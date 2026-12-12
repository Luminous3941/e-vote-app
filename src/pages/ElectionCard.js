import { Link } from 'react-router-dom';
import { demoElection } from '../demoElection';

export default function ElectionCard() {
  return (
    <main className="max-w-sm xs:mx-3 xm:mx-auto my-3 bg-gradient-to-r from-yellow-400 to-yellow-200 py-6 px-3 rounded-lg shadow-lg">
      <h1 className="text-xl font-semibold text-gray-900">{demoElection.title}</h1>
      <p className="mt-3 text-sm text-gray-900">Practice selecting and confirming a mock ballot. Demo results reflect the ballot saved in this browser.</p>
      <Link to="/select-candidate" className="block mt-4 w-full bg-gradient-to-r from-blue-600 to-gray-950 text-white py-2 rounded-lg text-center text-lg font-semibold hover:shadow-lg">
        Start demo ballot
      </Link>
      <Link to="/demo-results" className="inline-block mt-3 text-sm text-gray-900 underline">View demo results</Link>
    </main>
  );
}
