import { Link } from 'react-router-dom';
import { electionPath, electionStatus, statusLabels } from '../demoElection';

export default function Results({ elections, now }) {
  return (
    <section className="page-shell page-content">
      <h1 className="page-title">Results</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {elections.map(election => (
          <article key={election.id} className="light-card">
            <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
              {statusLabels[electionStatus(election, now)]}
            </span>
            <h2 className="mt-3 text-xl font-semibold">{election.title}</h2>
            <Link to={electionPath('/demo-results', election)} className="inline-flex min-h-11 items-center mt-3 font-semibold text-blue-800 underline" aria-label={`View results for ${election.title}`}>
              View results
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
