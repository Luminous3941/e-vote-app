import PartyLogo from './PartyLogo';
import BallotProgress from './BallotProgress';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { electionPath, findCandidate } from '../electionData';

export default function CastVote({ election, selectedId, ballot, onSubmit }) {
  const [confirmed, setConfirmed] = useState(false);
  const navigate = useNavigate();
  const candidate = findCandidate(election, selectedId);

  if (ballot) return <Navigate to={electionPath('/vote-confirmed', election)} replace />;
  if (!candidate) return <Navigate to={electionPath('/select-candidate', election)} replace />;

  function submitBallot(event) {
    event.preventDefault();
    if (!confirmed) return;
    if (!onSubmit(candidate.id)) {
      navigate(electionPath('/election-card', election), { replace: true });
      return;
    }
    navigate(electionPath('/vote-confirmed', election), { replace: true });
  }

  return (
    <section className="ballot-panel">
      <BallotProgress current="Review" />
      <p className="text-sm text-yellow-300">{election.title}</p>
      <h1 className="text-xl font-semibold mb-4">Review your ballot</h1>
      <div className="flex items-center gap-3 p-4 rounded-lg bg-slate-800">
        <PartyLogo candidate={candidate} />
        <div><p className="font-semibold">{candidate.name}</p><p className="text-sm text-slate-200">{candidate.party}</p></div>
      </div>
      <form onSubmit={submitBallot}>
        <label className="flex items-center gap-3 my-5">
          <input type="checkbox" checked={confirmed} onChange={event => setConfirmed(event.target.checked)} required className="accent-yellow-400" />
          I confirm my selection
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={!confirmed} className="primary-action">
            Submit ballot
          </button>
          <Link to={electionPath('/select-candidate', election)} className="secondary-action">Change candidate</Link>
        </div>
      </form>
    </section>
  );
}
