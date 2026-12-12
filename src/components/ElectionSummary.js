import { Link } from 'react-router-dom';
import { countVotes, electionPath, electionStatus, formatCountdown, statusLabels } from '../electionData';
import PartyLogo from './PartyLogo';

const statusClasses = {
  open: 'bg-emerald-100 text-emerald-900',
  upcoming: 'bg-amber-100 text-amber-900',
  closed: 'bg-slate-100 text-slate-700',
};

export default function ElectionSummary({ election, now, results = false, ballot = null }) {
  const status = electionStatus(election, now);
  const showTally = status === 'closed' || (status === 'open' && election.showWhileOpen);
  const tally = countVotes(election, ballot);
  const total = tally.reduce((sum, candidate) => sum + candidate.votes, 0);
  const useResults = results || status === 'closed';

  return (
    <article className="light-card flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">{election.office}</span>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[status]}`}>{statusLabels[status]}</span>
      </div>
      <h2 className="text-xl font-bold tracking-tight">{election.title}</h2>
      <ul aria-label="Parties on this ballot" className="flex flex-wrap gap-2">
        {election.candidates.map(candidate => <li key={candidate.id}><PartyLogo candidate={candidate} /></li>)}
      </ul>
      <div className="border-t border-slate-200 pt-3 text-sm text-slate-700">
        {results ? (
          showTally
            ? <p>{election.sampleVotes ? 'Sample ballots' : 'Ballots in this browser'} <strong className="ml-1 tabular-nums">{total.toLocaleString()}</strong></p>
            : <p>Results available after voting closes.</p>
        ) : (
          <>
            {status === 'upcoming' && <p>Opens in <span role="timer" className="tabular-nums font-semibold">{formatCountdown(election.opensAt - now)}</span></p>}
            {status === 'open' && <p>{election.candidates.length} candidates on the ballot</p>}
            {status === 'closed' && <p>Results available</p>}
          </>
        )}
      </div>
      <Link
        to={electionPath(useResults ? '/election-results' : '/election-card', election)}
        className={`${status === 'open' ? 'primary-action' : 'inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-4 py-2 font-semibold hover:bg-slate-100'} mt-auto self-start`}
        aria-label={`${useResults ? 'View results for' : 'View details for'} ${election.title}`}
      >
        {useResults ? 'View results' : 'View election'}
      </Link>
    </article>
  );
}
