import ElectionSummary from '../components/ElectionSummary';
import { electionStatus } from '../electionData';

export default function Results({ elections, now, ballots }) {
  const publishedCount = elections.filter(election => electionStatus(election, now) === 'closed' || (electionStatus(election, now) === 'open' && election.showWhileOpen)).length;

  return (
    <section className="page-shell page-content">
      <header className="dark-panel grid items-end gap-5 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-sm font-semibold tracking-wide text-yellow-300">Nigeria · National elections</p>
          <h1 className="page-title mt-2">Results centre</h1>
          <p className="mt-3 max-w-xl text-slate-300">Review vote counts, party standings, and result availability across national contests.</p>
        </div>
        <div className="border-t border-slate-700 pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
          <p className="text-3xl font-bold tabular-nums text-yellow-300">{publishedCount}<span className="text-xl text-slate-300"> / {elections.length}</span></p>
          <p className="text-sm text-slate-300">Tallies available</p>
        </div>
      </header>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {elections.map(election => <ElectionSummary key={election.id} election={election} now={now} ballot={ballots[election.id]} results />)}
      </div>
    </section>
  );
}
