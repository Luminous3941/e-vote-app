import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { demoElection, findCandidate } from '../demoElection';

export default function CastVote({ selectedId, ballot, onSubmit }) {
  const [confirmed, setConfirmed] = useState(false);
  const navigate = useNavigate();
  const candidate = findCandidate(selectedId);

  if (ballot) return <Navigate to="/vote-confirmed" replace />;
  if (!candidate) return <Navigate to="/select-candidate" replace />;

  function submitBallot(event) {
    event.preventDefault();
    if (!confirmed) return;
    onSubmit(candidate.id);
    navigate('/vote-confirmed', { replace: true });
  }

  return (
    <main className="max-w-md mx-3 xm:mx-auto my-3 py-6 px-4 rounded-lg shadow-lg text-white bg-gray-900">
      <p className="text-sm text-yellow-300">{demoElection.title}</p>
      <h1 className="text-xl font-semibold mb-4">Review your ballot</h1>
      <p className="p-4 rounded-lg bg-gradient-to-r from-blue-600 to-gray-950 font-semibold">{candidate.name}</p>
      <form onSubmit={submitBallot}>
        <label className="flex items-center gap-3 my-5">
          <input type="checkbox" checked={confirmed} onChange={event => setConfirmed(event.target.checked)} required className="accent-yellow-400" />
          I confirm this demo selection
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={!confirmed} className="rounded-lg bg-yellow-400 text-gray-900 px-4 py-2 font-semibold disabled:opacity-50">
            Submit demo ballot
          </button>
          <Link to="/select-candidate" className="rounded-lg bg-white text-gray-900 px-4 py-2">Change candidate</Link>
        </div>
      </form>
    </main>
  );
}
