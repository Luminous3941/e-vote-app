export default function PartyLogo({ candidate, className = 'h-12 w-12' }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 ${className}`}>
      <img src={candidate.logo} alt={`${candidate.initials} logo`} width="48" height="48" className="h-full w-full object-contain" />
    </span>
  );
}
