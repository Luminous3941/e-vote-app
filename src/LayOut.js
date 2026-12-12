import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Elections from './pages/Elections';
import Results from './pages/Results';
import WhatWeDo from './components/WhatWeDo';
import ElectionCard from './pages/ElectionCard';
import CandidateSelection from './components/CandidateSelection';
import CastVote from './components/CastVote';
import VoteConfirmation from './components/VoteConfirmation';
import Navbar from './components/NavBar';
import Footer from './components/Footer';
import TallyResults from './components/TallyResults';
import { ballotKey, createElections, electionPath, electionStatus, findCandidate, readBallot, readScheduleStart } from './electionData';

function Page({ children }) {
  return <div className="page-shell page-content">{children}</div>;
}

function ElectionRoutes({ elections, election, now }) {
  const [selectedId, setSelectedId] = useState(null);
  const [ballot, setBallot] = useState(() => readBallot(election));
  const key = ballotKey(election);
  const votingOpen = electionStatus(election, now) === 'open';

  useEffect(() => {
    function syncBallot(event) {
      if (event.key === key || event.key === null) setBallot(readBallot(election));
    }
    window.addEventListener('storage', syncBallot);
    return () => window.removeEventListener('storage', syncBallot);
  }, [election, key]);

  function submitBallot(id) {
    if (!findCandidate(election, id) || electionStatus(election, Date.now()) !== 'open') return false;
    const existing = readBallot(election) ?? ballot;
    if (existing) {
      setBallot(existing);
      return true;
    }

    try {
      window.localStorage.setItem(key, id);
    } catch {
      // Keep voting usable in memory if browser storage is blocked.
    }
    setBallot(id);
    setSelectedId(null);
    return true;
  }

  function resetBallot() {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Reset the in-memory ballot even if browser storage is blocked.
    }
    setBallot(null);
    setSelectedId(null);
  }

  const unavailable = <Navigate to={electionPath('/election-card', election)} replace />;
  const closedResults = electionPath('/election-results', elections[2]);

  return (
    <Routes>
      <Route path="/" element={<Home featuredElection={elections[0]} now={now} />} />
      <Route path="/elections" element={<Elections elections={elections} now={now} />} />
      <Route path="/results" element={<Results elections={elections} now={now} ballots={Object.fromEntries(elections.map(item => [item.id, item.id === election.id ? ballot : readBallot(item)]))} />} />
      <Route path="/about" element={<Page><WhatWeDo page /></Page>} />
      <Route path="/election-card" element={<Page><ElectionCard election={election} now={now} ballot={ballot} /></Page>} />
      <Route path="/select-candidate" element={votingOpen ? <Page><CandidateSelection election={election} selectedId={selectedId} onSelect={setSelectedId} ballot={ballot} /></Page> : unavailable} />
      <Route path="/cast-vote" element={votingOpen ? <Page><CastVote key={selectedId} election={election} selectedId={selectedId} ballot={ballot} onSubmit={submitBallot} /></Page> : unavailable} />
      <Route path="/vote-confirmed" element={<Page><VoteConfirmation election={election} ballot={ballot} /></Page>} />
      <Route path="/election-results" element={<Page><TallyResults election={election} now={now} ballot={ballot} onReset={resetBallot} /></Page>} />
      <Route path="/candidate-result" element={<Navigate to={closedResults} replace />} />
      <Route path="/election-result" element={<Navigate to={closedResults} replace />} />
    </Routes>
  );
}

function AppLayout() {
  const [elections] = useState(() => createElections(readScheduleStart()));
  const [now, setNow] = useState(Date.now);
  const { search } = useLocation();
  const electionId = new URLSearchParams(search).get('election');
  const election = electionId ? elections.find(item => item.id === electionId) : elections[0];

  useEffect(() => {
    const clock = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(clock);
  }, []);

  return (
    <div className="mobile-app-shell min-h-screen flex flex-col">
      <Navbar />
      <main id="page-content" className="flex-1">
        {election ? <ElectionRoutes key={election.id} elections={elections} election={election} now={now} /> : <Navigate to="/elections" replace />}
      </main>
      <Footer />
    </div>
  );
}

export default function LayOut() {
  return <Router><AppLayout /></Router>;
}
