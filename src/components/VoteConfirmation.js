import BallotProgress from './BallotProgress';
import { Link, Navigate } from 'react-router-dom';
import { electionPath, findCandidate } from '../demoElection';

export default function VoteConfirmation({ election, ballot }) {
  const candidate = findCandidate(election, ballot);
  if (!candidate) return <Navigate to={electionPath('/select-candidate', election)} replace />;

  return (
    <section className="ballot-panel">
      <BallotProgress current="Confirm" />
      <p className="text-sm text-yellow-300">{election.title}</p>
      <h1 className="text-xl font-semibold mb-3">Demo ballot confirmed</h1>
      <p>This browser recorded one demo ballot for <strong>{candidate.name}</strong>.</p>
      <div className="flex flex-wrap gap-3 mt-5">
        <Link to={electionPath('/demo-results', election)} className="primary-action">View demo results</Link>
        <Link to="/elections" className="secondary-action">Back to elections</Link>
      </div>
    </section>
  );
}
