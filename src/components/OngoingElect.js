import { Link } from 'react-router-dom';
import { demoElection } from '../demoElection';

export default function OngoingElect() {
  return (
    <div className="max-w-sm xs:mx-3 xm:mx-auto my-3 bg-gradient-to-r from-yellow-400 to-yellow-200 py-6 px-3 rounded-lg shadow-lg">
      <div className="flex justify-between items-start gap-3 mb-3">
        <h2 className="font-semibold text-gray-900">{demoElection.title}</h2>
        <span className="text-xs font-semibold text-gray-900">Demo</span>
      </div>
      <p className="text-sm text-gray-900 mb-4">Practice selecting, reviewing, and submitting a mock ballot.</p>
      <Link to="/election-card" className="inline-block rounded-lg bg-gray-900 text-white px-4 py-2 font-semibold">
        View demo election
      </Link>
    </div>
  );
}
