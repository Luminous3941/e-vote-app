import { Link } from 'react-router-dom';
import { demoElection } from '../demoElection';

export default function DemoResults({ ballot, onReset }) {
  return (
    <section className="ballot-panel">
      <p className="text-sm text-yellow-300">{demoElection.title}</p>
      <h1 className="text-xl font-semibold mb-3">Demo results</h1>
      <p role="status" className="mb-4">Demo ballots in this browser: {ballot ? 1 : 0}</p>
      <ul className="space-y-3">
        {demoElection.candidates.map(candidate => (
          <li key={candidate.id} className="flex justify-between gap-3 p-4 rounded-lg bg-gradient-to-r from-blue-600 to-gray-950">
            <span>{candidate.name}</span>
            <span>{candidate.id === ballot ? '1 vote' : '0 votes'}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3 mt-5">
        {ballot ? (
          <button type="button" onClick={onReset} className="primary-action">Reset demo ballot</button>
        ) : (
          <Link to="/select-candidate" className="primary-action">Start demo ballot</Link>
        )}
        <Link to="/elections" className="secondary-action">Back to elections</Link>
      </div>
    </section>
  );
}
