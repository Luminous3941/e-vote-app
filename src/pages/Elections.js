import { useState } from 'react';
import ElectionSummary from '../components/ElectionSummary';
import { electionStatus, statusLabels } from '../demoElection';

const filters = [['all', 'All'], ...Object.entries(statusLabels)];

export default function Elections({ elections, now }) {
  const [filter, setFilter] = useState('all');
  const visibleElections = elections.filter(election => filter === 'all' || electionStatus(election, now) === filter);

  return (
    <section className="page-shell page-content">
      <h1 className="page-title">Elections</h1>
      <div role="group" aria-label="Filter elections" className="mt-5 flex flex-wrap gap-2">
        {filters.map(([id, label]) => (
          <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)} className={`min-h-11 rounded-lg border px-4 py-2 font-semibold ${filter === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white text-slate-800'}`}>
            {label}
          </button>
        ))}
      </div>
      {visibleElections.length ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleElections.map(election => <ElectionSummary key={election.id} election={election} now={now} />)}
        </div>
      ) : <p className="mt-6 text-slate-700">No {statusLabels[filter]?.toLowerCase()} elections right now.</p>}
    </section>
  );
}
