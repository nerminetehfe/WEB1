import { Link } from 'react-router-dom';

function Register() {
  return (
    <section id="form-section">
      <h2>Register</h2>
      <div className="register-card">
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input type="text" className="form-control" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" required />
          </div>

          <div className="mb-3 register-group">
            <label className="form-label">Gender</label>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="g" />
              <label className="form-check-label">Male</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="g" />
              <label className="form-check-label">Female</label>
            </div>
          </div>

          <div className="mb-3 register-group">
            <label className="form-label">Sports Interested In</label>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" name="sports" value="Football" />
              <label className="form-check-label">Football</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" name="sports" value="Basketball" />
              <label className="form-check-label">Basketball</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" name="sports" value="Tennis" />
              <label className="form-check-label">Tennis</label>
            </div>
          </div>

          <button type="submit" className="btn btn-primary register-submit">Submit</button>
        </form>
      </div>
      <Link className="home-btn" to="/">Back to Home</Link>
    </section>
  );
}

export default Register;
