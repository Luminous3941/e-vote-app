import { Link } from 'react-router-dom';
import LastElectionResult from '../components/LastElectionResult';
import { demoElection } from '../demoElection';

export default function Results() {
  return (
    <section className="page-shell page-content">
      <h1 className="page-title">Results</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <article className="light-card">
          <span className="inline-block rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-900">Browser demo</span>
          <h2 className="mt-3 text-xl font-semibold">{demoElection.title}</h2>
          <p className="mt-3 text-sm text-slate-700">See the ballot saved in this browser.</p>
          <Link to="/demo-results" className="inline-flex min-h-11 items-center mt-3 font-semibold text-blue-800 underline">View demo results</Link>
        </article>
        <LastElectionResult />
      </div>
    </section>
  );
}
