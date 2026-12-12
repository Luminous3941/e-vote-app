import { Link } from 'react-router-dom';
import { demoElection } from '../demoElection';

export default function OngoingElect() {
  return (
    <article className="rounded-xl bg-gradient-to-br from-yellow-300 to-yellow-100 p-5 sm:p-7 text-slate-950 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-bold">{demoElection.title}</h2>
        <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">Open demo</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed">Three candidates. One practice ballot. Review your choice before submitting.</p>
      <Link to="/election-card" className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-800">
        View demo election
      </Link>
    </article>
  );
}
