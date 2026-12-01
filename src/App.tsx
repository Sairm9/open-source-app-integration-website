import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Apps from '@/pages/Apps';
import Notes from '@/pages/Notes';
import Pomodoro from '@/pages/Pomodoro';
import Converter from '@/pages/Converter';
import Community from '@/pages/Community';

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/apps" element={<Apps />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/pomodoro" element={<Pomodoro />} />
            <Route path="/converter" element={<Converter />} />
            <Route path="/community" element={<Community />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
