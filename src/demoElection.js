export const demoElection = {
  id: 'demo-campus-council',
  title: 'Campus Council Demo Election',
  candidates: [
    { id: 'A', name: 'Candidate A' },
    { id: 'B', name: 'Candidate B' },
    { id: 'C', name: 'Candidate C' },
  ],
};

export const ballotKey = `e-vote:ballot:${demoElection.id}`;

export function findCandidate(id) {
  return demoElection.candidates.find(candidate => candidate.id === id);
}

export function readBallot() {
  try {
    const id = window.localStorage.getItem(ballotKey);
    return findCandidate(id)?.id ?? null;
  } catch {
    return null;
  }
}
