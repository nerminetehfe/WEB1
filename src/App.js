import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Sports from './components/pages/Sports';
import Trivia from './components/pages/Trivia';
import Table from './components/pages/Table';
import Register from './components/pages/Register';
import homeImg from './components/images/home.jpeg';

function App() {
  return (
    <div className="app-layout">
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <section id="home-section">
                <div className="container">
                  <img src={homeImg} alt="Sports" />
                  <div className="center-text">
                    <h1>Sports</h1>
                    <p>Designer: Nermine tehfe</p>
                  </div>
                </div>
              </section>
            }
          />
          <Route path="/sports" element={<Sports />} />
          <Route path="/trivia" element={<Trivia />} />
          <Route path="/table" element={<Table />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
