const minute = 60_000;
const day = 24 * 60 * minute;

export const scheduleKey = 'e-vote:national-schedule-start';
export const statusLabels = { upcoming: 'Upcoming', open: 'Open', closed: 'Closed' };

const candidates = [
  { id: 'A', name: 'Candidate A', initials: 'APC', party: 'All Progressives Congress', logo: '/parties/apc.webp' },
  { id: 'B', name: 'Candidate B', initials: 'LP', party: 'Labour Party', logo: '/parties/lp.webp' },
  { id: 'C', name: 'Candidate C', initials: 'NNPP', party: 'New Nigeria Peoples Party', logo: '/parties/nnpp.webp' },
  { id: 'D', name: 'Candidate D', initials: 'PDP', party: 'Peoples Democratic Party', logo: '/parties/pdp.webp' },
];

export function readScheduleStart() {
  const now = Date.now();
  try {
    const saved = Number(window.localStorage.getItem(scheduleKey));
    if (Number.isSafeInteger(saved) && saved > 0 && saved <= now) return saved;
    window.localStorage.setItem(scheduleKey, String(now));
  } catch {
    // An unsaved schedule still works for the current page session.
  }
  return now;
}

export function createElections(start) {
  return [
    { id: 'presidential', title: 'Presidential Election', office: 'President of Nigeria', candidates, showWhileOpen: true },
    {
      id: 'national-assembly',
      title: 'National Assembly Election',
      office: 'Federal legislature',
      candidates,
      opensAt: start + 10 * minute,
      closesAt: start + 7 * day,
      showWhileOpen: false,
    },
    {
      id: 'presidential-archive',
      title: 'Presidential Election Archive',
      office: 'Illustrative national tally',
      candidates,
      opensAt: start - 2 * day,
      closesAt: start - day,
      sampleVotes: { A: 312000, B: 268000, C: 95000, D: 225000 },
    },
  ];
}

export function electionStatus(election, now) {
  if (election.closesAt && now >= election.closesAt) return 'closed';
  if (election.opensAt && now < election.opensAt) return 'upcoming';
  return 'open';
}

export function electionPath(path, election) {
  return `${path}?election=${encodeURIComponent(election.id)}`;
}

export function ballotKey(election) {
  return `e-vote:ballot:${election.id}`;
}

export function findCandidate(election, id) {
  return election.candidates.find(candidate => candidate.id === id);
}

export function readBallot(election) {
  try {
    const id = window.localStorage.getItem(ballotKey(election));
    return findCandidate(election, id)?.id ?? null;
  } catch {
    return null;
  }
}

export function countVotes(election, ballot) {
  return election.candidates.map(candidate => ({
    ...candidate,
    votes: (election.sampleVotes?.[candidate.id] ?? 0) + Number(candidate.id === ballot),
  }));
}

export function formatScheduleTime(time) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(time);
}

export function formatCountdown(milliseconds) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map(value => String(value).padStart(2, '0')).join(':');
}
