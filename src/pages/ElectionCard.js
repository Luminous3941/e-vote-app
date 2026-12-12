import { Link } from 'react-router-dom';
import { demoElection } from '../demoElection';

export default function ElectionCard() {
  return (
    <section className="ballot-panel">
      <h1 className="text-xl font-semibold text-slate-200">{demoElection.title}</h1>
      <p className="mt-3 text-sm text-slate-200">Practice selecting and confirming a mock ballot. Demo results reflect the ballot saved in this browser.</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link to="/select-candidate" className="primary-action">
          Start demo ballot
        </Link>
        <Link to="/demo-results" className="secondary-action">View demo results</Link>
      </div>
    </section>
  );
}
