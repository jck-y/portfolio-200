function Profile() {
  return (
    <div className="profile-container">
      {/* HEADER: PHOTO & NAME */}
      <header className="profile-header">
        <img
          src="https://th.bing.com/th/id/OIP.X6ZRtPf58NI2WBcA3zO7nAHaHa?w=183&h=183&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3"
          alt="Profile Photo"
          className="profile-photo"
        />
        <h1>Full Name</h1>
        <p className="subtitle">High School Student | Grade 11</p>
      </header>

      {/* PERSONAL INFORMATION */}
      <section className="info-card">
        <h2>Personal Information</h2>
        <div className="info-grid">
          <p>
            <strong>Student ID:</strong> student id
          </p>
          <p>
            <strong>Date of Birth:</strong> date ??
          </p>
          <p>
            <strong>Place of Birth:</strong> ??
          </p>
          <p>
            <strong>Address:</strong> address???
          </p>
          <p>
            <strong>Hobbies:</strong> any hobby??{" "}
          </p>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="info-card">
        <h2>Education</h2>
        <div className="info-grid">
          <p>
            <strong>School:</strong> school?
          </p>
          <p>
            <strong>Grade:</strong> grade??
          </p>
          <p>
            <strong>Extracurricular:</strong> Extracurricular???
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section className="info-card">
        <h2>Skills</h2>
        <ul className="skills-list">
          <li>HTML & CSS</li>
          <li>Basic JavaScript</li>
          <li>Responsive Web Design</li>
          <li>Learning React.js</li>
        </ul>
      </section>

      {/* CONTACT */}
      <section className="info-card">
        <h2>Contact</h2>
        <p>
          <strong>Email:</strong> yourname@gmail.com
        </p>
        <p>
          <strong>Instagram:</strong> @yourusername
        </p>
      </section>

      {/* CSS: CLEAN, PROFESSIONAL, FULL SCREEN */}
      <style jsx>{`
        /* FULL PAGE CONTAINER */
        .profile-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 30px;
          background-color: #ffffff;
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        /* HEADER */
        .profile-header {
          text-align: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 25px;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .profile-photo {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 5px solid white;
          object-fit: cover;
          margin-bottom: 15px;
        }

        .profile-header h1 {
          margin: 10px 0;
          font-size: 28px;
          font-weight: 600;
        }

        .subtitle {
          font-size: 16px;
          opacity: 0.9;
          font-weight: 300;
        }

        /* INFO CARD */
        .info-card {
          background-color: #f8f9fc;
          padding: 20px;
          border-radius: 12px;
          border-left: 4px solid #667eea;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .info-card h2 {
          color: #667eea;
          font-size: 20px;
          margin-bottom: 12px;
          border-bottom: 2px solid #e0e6ff;
          padding-bottom: 6px;
        }

        .info-grid p {
          margin: 8px 0;
          font-size: 15px;
          color: #2d3748;
        }

        .info-grid strong {
          color: #1a202c;
          min-width: 120px;
          display: inline-block;
        }

        /* SKILLS LIST */
        .skills-list {
          list-style: none;
          padding: 0;
        }

        .skills-list li {
          background-color: #e6f0ff;
          color: #1a56db;
          padding: 8px 12px;
          margin: 6px 0;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          border-left: 3px solid #1a56db;
        }

        /* RESPONSIVE? TIDAK PERLU – LAPTOP ONLY */
        /* Semua ukuran tetap, tidak berubah di HP */
      `}</style>
    </div>
  );
}

export default Profile;
