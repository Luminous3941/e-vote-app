import { Link } from 'react-router-dom';
import { electionPath, electionStatus, formatCountdown, statusLabels } from '../demoElection';

export default function ElectionSummary({ election, now }) {
  const status = electionStatus(election, now);
  const open = status === 'open';

  return (
    <article className={open ? 'rounded-xl bg-gradient-to-br from-yellow-300 to-yellow-100 p-5 sm:p-7 text-slate-950 shadow-sm' : 'light-card'}>
      <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${open ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-800'}`}>
        {statusLabels[status]}
      </span>
      <h2 className="mt-3 text-xl font-bold">{election.title}</h2>
      <p className="mt-3 text-sm leading-relaxed">
        {status === 'upcoming' && <>Opens in <span role="timer" className="tabular-nums font-semibold">{formatCountdown(election.opensAt - now)}</span></>}
        {open && 'Choose a candidate and review your practice ballot.'}
        {status === 'closed' && 'Voting has closed. View the demo results.'}
      </p>
      <Link
        to={electionPath(status === 'closed' ? '/demo-results' : '/election-card', election)}
        className={open ? 'mt-5 inline-flex min-h-11 items-center rounded-lg bg-slate-900 text-white px-4 py-2 font-semibold hover:bg-slate-800' : 'mt-3 inline-flex min-h-11 items-center font-semibold text-blue-800 underline'}
        aria-label={`${status === 'closed' ? 'View results for' : 'View details for'} ${election.title}`}
      >
        {status === 'closed' ? 'View results' : 'View election'}
      </Link>
    </article>
  );
}
