import PartyLogo from './PartyLogo';
import { Link } from 'react-router-dom';
import { countVotes, electionPath, electionStatus } from '../electionData';

export default function TallyResults({ election, now, ballot, onReset }) {
  const status = electionStatus(election, now);
  const released = status === 'closed' || (status === 'open' && election.showWhileOpen);
  const tally = countVotes(election, ballot);
  const total = tally.reduce((sum, candidate) => sum + candidate.votes, 0);

  return (
    <section className="ballot-panel">
      <p className="text-sm text-yellow-300">{election.title}</p>
      <h1 className="text-xl font-semibold mb-3">Election results</h1>
      {released ? (
        <>
          <p role="status" className="mb-4">Total votes: {total.toLocaleString()}</p>
          {election.sampleVotes && <p className="mb-4 text-sm text-slate-300">Illustrative tally. These figures are sample data.</p>}
          {total === 0 && <p className="mb-4 text-sm text-slate-300">No practice ballots yet.</p>}
          <ul className="space-y-3">
            {tally.map(candidate => {
              const share = total ? candidate.votes / total * 100 : 0;
              return (
                <li key={candidate.id} className="rounded-lg bg-slate-800 p-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-3">
                <PartyLogo candidate={candidate} />
                <span><strong className="block">{candidate.name}</strong><span className="text-sm text-slate-200">{candidate.party}</span></span>
              </span>
                    <span>{candidate.votes.toLocaleString()} {candidate.votes === 1 ? 'vote' : 'votes'} · {share.toFixed(1)}%</span>
                  </div>
                  <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-slate-700">
                    <div className="h-full rounded-full bg-yellow-400" style={{ width: `${share}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      ) : <p role="status">Results will be available after voting closes.</p>}
      <div className="flex flex-wrap gap-3 mt-5">
        {ballot && <button type="button" onClick={onReset} className="primary-action">Reset practice ballot</button>}
        {!ballot && status === 'open' && <Link to={electionPath('/select-candidate', election)} className="primary-action">Open ballot</Link>}
        <Link to="/results" className="secondary-action">Back to results</Link>
      </div>
    </section>
  );
}
