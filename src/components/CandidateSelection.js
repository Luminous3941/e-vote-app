import PartyLogo from './PartyLogo';
import BallotProgress from './BallotProgress';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { electionPath, findCandidate } from '../electionData';

export default function CandidateSelection({ election, selectedId, onSelect, ballot }) {
  const navigate = useNavigate();

  if (ballot) return <Navigate to={electionPath('/vote-confirmed', election)} replace />;

  function continueToReview(event) {
    event.preventDefault();
    if (findCandidate(election, selectedId)) navigate(electionPath('/cast-vote', election));
  }

  return (
    <section className="ballot-panel">
      <BallotProgress current="Select" />
      <p className="text-sm text-yellow-300">{election.title}</p>
      <h1 className="text-xl font-semibold mb-4">Select your candidate</h1>
      <form onSubmit={continueToReview}>
        <fieldset className="space-y-3">
          <legend className="sr-only">Candidates</legend>
          {election.candidates.map(candidate => (
            <label key={candidate.id} className={`flex items-center gap-3 p-4 rounded-lg cursor-pointer border-2 bg-gradient-to-r from-blue-600 to-gray-950 ${selectedId === candidate.id ? 'border-yellow-400' : 'border-transparent'}`}>
              <input
                type="radio"
                name="candidate"
                value={candidate.id}
                checked={selectedId === candidate.id}
                onChange={() => onSelect(candidate.id)}
                required
                className="accent-yellow-400"
              />
              <span className="flex min-w-0 items-center gap-3">
                <PartyLogo candidate={candidate} />
                <span><strong className="block">{candidate.name}</strong><span className="text-sm text-slate-200">{candidate.party}</span></span>
              </span>
            </label>
          ))}
        </fieldset>
        <button type="submit" disabled={!selectedId} className="mt-5 w-full primary-action">
          Continue to review
        </button>
      </form>
      <Link to="/elections" className="mt-4 inline-block text-yellow-300 underline">Back to elections</Link>
    </section>
  );
}
