const { createHmac, randomBytes, timingSafeEqual } = require('node:crypto');
const { getAddress, verifyMessage } = require('ethers');

const challengeName = 'evote_challenge';
const sessionName = 'evote_session';
const challengeLifetime = 300;
const sessionLifetime = 3600;

function signToken(payload, secret) {
  const content = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = createHmac('sha256', secret).update(content).digest('base64url');
  return `${content}.${signature}`;
}

function readToken(token, secret, kind, origin) {
  const [content, signature, extra] = (token ?? '').split('.');
  if (!content || !signature || extra !== undefined) return null;
  const expected = createHmac('sha256', secret).update(content).digest();
  const received = Buffer.from(signature, 'base64url');
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(content, 'base64url').toString());
    return payload.kind === kind && payload.origin === origin && payload.expiresAt > Date.now() ? payload : null;
  } catch {
    return null;
  }
}

function getCookie(request, name) {
  const prefix = `${name}=`;
  return (request.headers.cookie ?? '').split(';').map(value => value.trim())
    .find(value => value.startsWith(prefix))?.slice(prefix.length);
}

function cookie(name, value, maxAge, secure) {
  return `${name}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; SameSite=Lax${secure ? '; Secure' : ''}`;
}

function messageFor(challenge) {
  return [
    `${new URL(challenge.origin).host} wants you to sign in to E-Vote with your Ethereum account:`,
    challenge.address,
    '',
    'Sign in to E-Vote. This message does not submit a ballot or authorize a transaction.',
    '',
    `Origin: ${challenge.origin}`,
    `Nonce: ${challenge.nonce}`,
    `Issued at: ${new Date(challenge.issuedAt).toISOString()}`,
    `Expires at: ${new Date(challenge.expiresAt).toISOString()}`,
  ].join('\n');
}

module.exports = function wallet(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  const reply = (status, body) => response.status(status).json(body);
  const secret = process.env.WALLET_SESSION_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) return reply(503, { error: 'Wallet sign-in is not configured on this deployment.' });

  const host = request.headers.host ?? '';
  if (!/^[a-z0-9.-]+(?::[0-9]+)?$/i.test(host)) return reply(400, { error: 'Invalid request host.' });
  const secure = !/^(localhost|127\.0\.0\.1)(?::\d+)?$/i.test(host);
  const origin = `${secure ? 'https' : 'http'}://${host.toLowerCase()}`;

  if (request.method === 'GET') {
    const session = readToken(getCookie(request, sessionName), secret, 'session', origin);
    return reply(200, { address: session?.address ?? null });
  }
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'GET, POST');
    return reply(405, { error: 'Method not allowed.' });
  }
  if (request.headers.origin !== origin) return reply(403, { error: 'Invalid request origin.' });

  const { action, address, signature } = request.body ?? {};
  if (action === 'logout') {
    response.setHeader('Set-Cookie', [cookie(sessionName, '', 0, secure), cookie(challengeName, '', 0, secure)]);
    return reply(200, { address: null });
  }

  if (action === 'challenge') {
    try {
      const now = Date.now();
      const challenge = {
        kind: 'challenge', origin, address: getAddress(address), nonce: randomBytes(24).toString('hex'),
        issuedAt: now, expiresAt: now + challengeLifetime * 1000,
      };
      response.setHeader('Set-Cookie', cookie(challengeName, signToken(challenge, secret), challengeLifetime, secure));
      return reply(200, { message: messageFor(challenge) });
    } catch {
      return reply(400, { error: 'Select a valid Ethereum wallet account.' });
    }
  }

  if (action === 'verify') {
    response.setHeader('Set-Cookie', cookie(challengeName, '', 0, secure));
    const challenge = readToken(getCookie(request, challengeName), secret, 'challenge', origin);
    if (!challenge) return reply(401, { error: 'Your sign-in request expired. Please start again.' });
    let signer;
    try {
      if (typeof signature !== 'string' || signature.length > 134) throw new Error('Invalid signature length');
      signer = verifyMessage(messageFor(challenge), signature);
    } catch {
      return reply(401, { error: 'The wallet signature could not be verified.' });
    }
    if (signer !== challenge.address) return reply(401, { error: 'The signature came from a different wallet.' });
    const session = { kind: 'session', origin, address: signer, expiresAt: Date.now() + sessionLifetime * 1000 };
    response.setHeader('Set-Cookie', [
      cookie(challengeName, '', 0, secure),
      cookie(sessionName, signToken(session, secret), sessionLifetime, secure),
    ]);
    return reply(200, { address: signer });
  }

  return reply(400, { error: 'Unknown wallet action.' });
};
