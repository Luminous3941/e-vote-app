import { Link } from 'react-router-dom';
import { electionPath, electionStatus, formatCountdown, formatScheduleTime, statusLabels } from '../demoElection';

export default function ElectionCard({ election, now, ballot }) {
  const status = electionStatus(election, now);

  return (
    <section className="ballot-panel">
      <p className="text-yellow-300 text-sm font-semibold">{statusLabels[status]} · Demo election</p>
      <h1 className="text-xl font-semibold text-slate-200 mt-2">{election.title}</h1>
      {status === 'upcoming' && (
        <p className="mt-3 text-sm text-slate-200">
          Voting opens {formatScheduleTime(election.opensAt)}. Time remaining: <span role="timer" className="tabular-nums">{formatCountdown(election.opensAt - now)}</span>.
        </p>
      )}
      {status === 'closed' && <p className="mt-3 text-sm text-slate-200">Voting has closed.</p>}
      {status === 'open' && <p className="mt-3 text-sm text-slate-200">Practice selecting and confirming a mock ballot. Your demo ballot is saved in this browser.</p>}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {status === 'open' && !ballot && <Link to={electionPath('/select-candidate', election)} className="primary-action">Start demo ballot</Link>}
        {ballot && <Link to={electionPath('/vote-confirmed', election)} className="primary-action">View your ballot</Link>}
        <Link to={electionPath('/demo-results', election)} className="secondary-action">View demo results</Link>
        <Link to="/elections" className="secondary-action">Back to elections</Link>
      </div>
    </section>
  );
}
