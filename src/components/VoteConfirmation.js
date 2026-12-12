import BallotProgress from './BallotProgress';
import { Link, Navigate } from 'react-router-dom';
import { electionPath, findCandidate } from '../electionData';

export default function VoteConfirmation({ election, ballot }) {
  const candidate = findCandidate(election, ballot);
  if (!candidate) return <Navigate to={electionPath('/select-candidate', election)} replace />;

  return (
    <section className="ballot-panel">
      <BallotProgress current="Confirm" />
      <p className="text-sm text-yellow-300">{election.title}</p>
      <h1 className="text-xl font-semibold mb-3">Ballot confirmed</h1>
      <p>This browser recorded one practice ballot for <strong>{candidate.name}</strong> ({candidate.initials}).</p>
      <div className="flex flex-wrap gap-3 mt-5">
        <Link to={electionPath('/election-results', election)} className="primary-action">View results</Link>
        <Link to="/elections" className="secondary-action">Back to elections</Link>
      </div>
    </section>
  );
}
