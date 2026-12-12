import { Link } from 'react-router-dom';
import ElectionSummary from '../components/ElectionSummary';
import WhatWeDo from '../components/WhatWeDo';

export default function Home({ featuredElection, now }) {
  return (
    <div className="page-shell page-content space-y-8">
      <section className="dark-panel grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:p-10">
        <div>
          <p className="font-semibold text-sm text-yellow-300 mb-3">Nigeria · National elections</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">National election portal</h1>
          <p className="mt-4 max-w-md text-slate-300 leading-relaxed">Explore presidential and National Assembly contests, review the ballot, and follow election results.</p>
          <Link to="/elections" className="primary-action mt-6">Browse elections</Link>
        </div>
        <ElectionSummary election={featuredElection} now={now} />
      </section>
      <WhatWeDo />
    </div>
  );
}
