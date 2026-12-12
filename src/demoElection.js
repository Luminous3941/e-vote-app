const minute = 60_000;
const day = 24 * 60 * minute;

export const scheduleKey = 'e-vote:demo-schedule-start';
export const statusLabels = { upcoming: 'Upcoming', open: 'Open', closed: 'Closed' };

const candidates = [
  { id: 'A', name: 'Candidate A' },
  { id: 'B', name: 'Candidate B' },
  { id: 'C', name: 'Candidate C' },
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
    { id: 'demo-campus-council', title: 'Campus Council Demo Election', candidates, showWhileOpen: true },
    {
      id: 'demo-student-assembly',
      title: 'Student Assembly Demo Election',
      candidates,
      opensAt: start + 10 * minute,
      closesAt: start + 7 * day,
      showWhileOpen: false,
    },
    {
      id: 'demo-community-board',
      title: 'Community Board Demo Election',
      candidates,
      opensAt: start - 2 * day,
      closesAt: start - day,
      sampleVotes: { A: 54, B: 31, C: 15 },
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
