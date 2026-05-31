import { Link } from 'react-router-dom';
import footballImg from '../images/sports/football.jpeg';
import basketballImg from '../images/sports/basketball.jpeg';
import tennisImg from '../images/sports/tennis.jpeg';
import athleticsImg from '../images/sports/athletics.jpeg';

function Sports() {
  const sportsList = [
    { img: footballImg, title: 'Football', text: 'Football leagues and tournaments.' },
    { img: basketballImg, title: 'Basketball', text: 'NBA and international basketball.' },
    { img: tennisImg, title: 'Tennis', text: 'Grand slams and top players.' },
    { img: athleticsImg, title: 'Athletics', text: 'Running, jumping, throwing.' },
  ];

  return (
    <section id="sports-section">
      <h2>Sports</h2>
      <div className="cards">
        {sportsList.map((item) => (
          <div className="card" key={item.title}>
            <img src={item.img} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
      <Link className="home-btn" to="/">Back to Home</Link>
    </section>
  );
}

export default Sports;
