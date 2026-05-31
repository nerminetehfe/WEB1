import { Link } from 'react-router-dom';

function Trivia() {
  return (
    <section id="trivia-section">
      <h2>Trivia</h2>
      <div className="trivia">
        <details>
          <summary>Most World Cups?</summary>
          <p>Brazil.</p>
        </details>
        <details>
          <summary>100 points in one NBA game?</summary>
          <p>Wilt Chamberlain.</p>
        </details>
        <details>
          <summary>Most Grand Slams?</summary>
          <p>Novak Djokovic.</p>
        </details>
      </div>
      <Link className="home-btn" to="/">Back to Home</Link>
    </section>
  );
}

export default Trivia;
