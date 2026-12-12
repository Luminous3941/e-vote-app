import votingIcon from '../Img/voting-icon.png';

export default function WhatWeDo({ page = false }) {
  const Heading = page ? 'h1' : 'h2';
  return (
    <section className="light-card flex flex-wrap items-start gap-4">
      <img src={votingIcon} alt="" width="48" height="48" className="rounded-lg shrink-0" />
      <div className="flex-1 min-w-[12rem]">
        <Heading className="text-xl font-semibold">About E‑Vote</Heading>
        <p className="mt-2 text-slate-700 leading-relaxed">E‑Vote is an independent portfolio project for exploring Nigeria’s national election workflow. Candidate names, schedules and tallies are illustrative. Practice ballots stay in this browser.</p>
        <a href="https://lasiec.gov.ng/registered-political-parties/" className="mt-3 inline-block text-sm font-semibold text-blue-800 underline">Party logo source</a>
      </div>
    </section>
  );
}
