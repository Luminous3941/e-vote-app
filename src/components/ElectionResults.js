import { Link } from 'react-router-dom';

const candidates = [
  { name: 'Candidate A', votes: 5113094 },
  { name: 'Candidate B', votes: 4196263 },
  { name: 'Candidate C', votes: 2444882 },
];
const totalVotes = candidates.reduce((total, candidate) => total + candidate.votes, 0);

export default function ElectionResults() {
  return (
    <section className="ballot-panel">
      <p className="text-sm font-semibold text-yellow-300">Closed · Sample data</p>
      <h1 className="text-2xl font-bold mt-2">Sample election results</h1>
      <p className="mt-5 text-slate-300">Total sample votes</p>
      <p className="text-3xl font-semibold">{totalVotes.toLocaleString()}</p>
      <ul className="space-y-3 my-6">
        {candidates.map(candidate => {
          const share = (candidate.votes / totalVotes * 100).toFixed(1);
          return (
            <li key={candidate.name} className="rounded-lg bg-slate-800 p-4">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="font-semibold">{candidate.name}</span>
                <span className="text-slate-200">{candidate.votes.toLocaleString()} votes · {share}%</span>
              </div>
              <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-slate-700">
                <div className="h-full rounded-full bg-yellow-400" style={{ width: `${share}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
      <Link to="/results" className="secondary-action">Back to results</Link>
    </section>
  );
}
