import { useState } from 'react';
import { Link } from 'react-router-dom';
import { checkTable2Fields } from '../../table2Logic';

const startRows = [
  { sport: 'Football', label: 'nermine', info: 'Played with 11 players' },
  { sport: 'Basketball', label: 'nermina', info: 'Played with 5 players' },
  { sport: 'Tennis', label: 'Uzak sehir', info: 'Played individually or doubles' },
];

function Table() {
  const [rows, setRows] = useState(startRows);
  const [sport, setSport] = useState('');
  const [label, setLabel] = useState('');
  const [info, setInfo] = useState('');

  function addRow() {
    const result = checkTable2Fields(sport, label, info);
    if (!result.ok) {
      alert('Please fill all fields');
      return;
    }

    setRows([...rows, result.row]);
    setSport('');
    setLabel('');
    setInfo('');
  }

  return (
    <section id="table-section">
      <h2>Table 1</h2>

      <table className="table-bordered table1">
        <colgroup>
          <col style={{ backgroundColor: '#ffeb99' }} />
          <col style={{ backgroundColor: '#ffd6d6' }} />
          <col style={{ backgroundColor: '#d6f0ff' }} />
        </colgroup>
        <thead>
          <tr>
            <th rowSpan="2">Sport</th>
            <th colSpan="2">Details</th>
          </tr>
          <tr>
            <th>Players</th>
            <th>Origin</th>
          </tr>
        </thead>
        <tbody>
          <tr className="sport-football">
            <td rowSpan="2">Football</td>
            <td>11</td>
            <td>England</td>
          </tr>
          <tr className="sport-football">
            <td colSpan="2">Most popular sport in the world</td>
          </tr>
          <tr className="sport-basketball">
            <td>Basketball</td>
            <td>5</td>
            <td>USA</td>
          </tr>
          <tr className="sport-tennis">
            <td>Tennis</td>
            <td>1 or 2</td>
            <td>France</td>
          </tr>
        </tbody>
      </table>

      <h2 className="table-title">Table 2</h2>
      <div className="table2-add">
        <div className="table2-inline">
          <select
            className="form-control"
            value={sport}
            onChange={(e) => setSport(e.target.value)}
          >
            <option value="">Choose sport</option>
            <option value="Football">Football</option>
            <option value="Basketball">Basketball</option>
            <option value="Tennis">Tennis</option>
            <option value="Athletics">Athletics</option>
          </select>
          <input
            type="text"
            className="form-control"
            placeholder="Player Name"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          />
        </div>
        <input
          type="text"
          id="table2-info"
          className="form-control mb-2"
          placeholder="Hover info text"
          value={info}
          onChange={(e) => setInfo(e.target.value)}
        />
        <button type="button" className="btn btn-primary" onClick={addRow}>
          Add Row
        </button>
      </div>

      <table className="table-bordered table2" id="table2-data">
        <thead>
          <tr>
            <th>Sport</th>
            <th>Player and Info</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td>{row.sport}</td>
              <td className="hover-cell">
                {row.label}
                <span className="info">{row.info}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Link className="home-btn" to="/">Back to Home</Link>
    </section>
  );
}

export default Table;
