import { Link, Navigate } from 'react-router-dom';
import { demoElection, findCandidate } from '../demoElection';

export default function VoteConfirmation({ ballot }) {
  const candidate = findCandidate(ballot);
  if (!candidate) return <Navigate to="/select-candidate" replace />;

  return (
    <main className="max-w-md mx-3 xm:mx-auto my-3 py-6 px-4 rounded-lg shadow-lg text-white bg-gray-900">
      <p className="text-sm text-yellow-300">{demoElection.title}</p>
      <h1 className="text-xl font-semibold mb-3">Demo ballot confirmed</h1>
      <p>This browser recorded one demo ballot for <strong>{candidate.name}</strong>.</p>
      <div className="flex flex-wrap gap-3 mt-5">
        <Link to="/demo-results" className="rounded-lg bg-yellow-400 text-gray-900 px-4 py-2 font-semibold">View demo results</Link>
        <Link to="/elections" className="rounded-lg bg-white text-gray-900 px-4 py-2">Back to elections</Link>
      </div>
    </main>
  );
}
