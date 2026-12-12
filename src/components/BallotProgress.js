const steps = ['Select', 'Review', 'Confirm'];

export default function BallotProgress({ current }) {
  return (
    <ol aria-label="Ballot progress" className="grid grid-cols-3 gap-2 border-b border-slate-700 pb-4 mb-5 text-center text-sm">
      {steps.map(step => (
        <li key={step} aria-current={step === current ? 'step' : undefined} className={step === current ? 'font-semibold text-yellow-300' : 'text-slate-300'}>
          {step}
        </li>
      ))}
    </ol>
  );
}
