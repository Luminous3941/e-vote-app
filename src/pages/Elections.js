import OngoingElect from '../components/OngoingElect';
import UpcomingElect from '../components/UpcomingElect';
import LastElectionResult from '../components/LastElectionResult';

export default function Elections() {
  return (
    <section className="page-shell page-content">
      <h1 className="page-title">Elections</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <OngoingElect />
        <UpcomingElect />
        <LastElectionResult />
      </div>
    </section>
  );
}
