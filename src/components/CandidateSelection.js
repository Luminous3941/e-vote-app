import { Link, Navigate, useNavigate } from 'react-router-dom';
import { demoElection, findCandidate } from '../demoElection';

export default function CandidateSelection({ selectedId, onSelect, ballot }) {
  const navigate = useNavigate();

  if (ballot) return <Navigate to="/vote-confirmed" replace />;

  function continueToReview(event) {
    event.preventDefault();
    if (findCandidate(selectedId)) navigate('/cast-vote');
  }

  return (
    <main className="max-w-md mx-3 xm:mx-auto my-3 py-6 px-4 rounded-lg shadow-lg text-white bg-gray-900">
      <p className="text-sm text-yellow-300">{demoElection.title}</p>
      <h1 className="text-xl font-semibold mb-4">Select your candidate</h1>
      <form onSubmit={continueToReview}>
        <fieldset className="space-y-3">
          <legend className="sr-only">Candidates</legend>
          {demoElection.candidates.map(candidate => (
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
              <span className="font-semibold">{candidate.name}</span>
            </label>
          ))}
        </fieldset>
        <button type="submit" disabled={!selectedId} className="mt-5 w-full rounded-lg bg-yellow-400 text-gray-900 px-4 py-2 font-semibold disabled:opacity-50">
          Continue to review
        </button>
      </form>
      <Link to="/elections" className="mt-4 inline-block text-yellow-300 underline">Back to elections</Link>
    </main>
  );
}
