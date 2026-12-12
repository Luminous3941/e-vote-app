import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Home from './pages/Home';
import Elections from './pages/Elections'
import Results from './pages/Results';
import WhatWeDo from './components/WhatWeDo';
import ElectionCard from './pages/ElectionCard';
import CandidateSelection from './components/CandidateSelection';
import CastVote from './components/CastVote';
import VoteConfirmation from './components/VoteConfirmation';
import ElectionResults from './components/ElectionResults';
import Navbar from './components/NavBar';
import Footer from './components/Footer';
import DemoResults from './components/DemoResults';
import { ballotKey, findCandidate, readBallot } from './demoElection';

const LayOut = () => {
  const [selectedId, setSelectedId] = useState(null);
  const [ballot, setBallot] = useState(readBallot);

  useEffect(() => {
    function syncBallot(event) {
      if (event.key === ballotKey || event.key === null) setBallot(readBallot());
    }
    window.addEventListener('storage', syncBallot);
    return () => window.removeEventListener('storage', syncBallot);
  }, []);

  function submitBallot(id) {
    if (!findCandidate(id)) return;
    const existing = readBallot() ?? ballot;
    if (existing) {
      setBallot(existing);
      return;
    }

    try {
      window.localStorage.setItem(ballotKey, id);
    } catch {
      // The demo stays usable in the current page when storage is blocked.
    }
    setBallot(id);
    setSelectedId(null);
  }

  function resetBallot() {
    try {
      window.localStorage.removeItem(ballotKey);
    } catch {
      // Reset the in-memory demo state even if browser storage is blocked.
    }
    setBallot(null);
    setSelectedId(null);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Router>
        <Navbar/>
        <main id="page-content" className="flex-1">
          <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/elections' element={<Elections/>}></Route>
            <Route path='/results' element={<Results/>}></Route>
            <Route path='/about' element={<div className="page-shell page-content"><WhatWeDo page /></div>}></Route>
            <Route path='/election-card' element={<div className="page-shell page-content"><ElectionCard/></div>}></Route>
            <Route path='/select-candidate' element={<div className="page-shell page-content"><CandidateSelection selectedId={selectedId} onSelect={setSelectedId} ballot={ballot}/></div>}></Route>
            <Route path='/cast-vote' element={<div className="page-shell page-content"><CastVote key={selectedId} selectedId={selectedId} ballot={ballot} onSubmit={submitBallot}/></div>}></Route>
            <Route path='/vote-confirmed' element={<div className="page-shell page-content"><VoteConfirmation ballot={ballot}/></div>}></Route>
            <Route path='/demo-results' element={<div className="page-shell page-content"><DemoResults ballot={ballot} onReset={resetBallot}/></div>} />
            <Route path='/candidate-result' element={<div className="page-shell page-content"><ElectionResults/></div>}></Route>
            <Route path='/election-result' element={<div className="page-shell page-content"><ElectionResults/></div>}></Route>
          </Routes>
        </main>
        <Footer/>
      </Router>
    </div>
  )
}

export default LayOut
