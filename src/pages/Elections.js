import { useState } from 'react';
import ElectionSummary from '../components/ElectionSummary';
import { electionStatus, statusLabels } from '../electionData';

const filters = [['all', 'All'], ...Object.entries(statusLabels)];

export default function Elections({ elections, now }) {
  const [filter, setFilter] = useState('all');
  const visibleElections = elections.filter(election => filter === 'all' || electionStatus(election, now) === filter);

  return (
    <section className="page-shell page-content">
      <header className="dark-panel grid items-end gap-6 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-sm font-semibold tracking-wide text-yellow-300">Nigeria · Federal elections</p>
          <h1 className="page-title mt-2">National elections</h1>
          <p className="mt-3 max-w-xl text-slate-300">Find a contest, see which parties are on the ballot, and check whether voting is open.</p>
        </div>
        <dl className="grid grid-cols-3 gap-3 border-t border-slate-700 pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
          {Object.entries(statusLabels).map(([id, label]) => (
            <div key={id}>
              <dt className="text-xs text-slate-300">{label}</dt>
              <dd className="text-2xl font-bold text-yellow-300">{elections.filter(election => electionStatus(election, now) === id).length}</dd>
            </div>
          ))}
        </dl>
      </header>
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
