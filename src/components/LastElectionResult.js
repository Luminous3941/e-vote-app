import { Link } from 'react-router-dom';

export default function LastElectionResult() {
  return (
    <article className="light-card">
      <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">Closed</span>
      <h2 className="mt-3 text-xl font-semibold">Sample election results</h2>
      <p className="mt-3 text-sm text-slate-700">See how vote counts and shares are presented after an election closes.</p>
      <Link to="/election-result" className="inline-flex min-h-11 items-center mt-3 font-semibold text-blue-800 underline">View sample results</Link>
    </article>
  );
}
