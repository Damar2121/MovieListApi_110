import Navbar from "../components/Navbar";

const AboutPage = () => {
    return (
        <div>
            <Navbar />
            <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1rem' }}>
                <div style={{
                    background: 'var(--bg-card)',
                    padding: '2rem',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-color)',
                    textAlign: 'center'
                }}>
                    <h1 style={{ marginBottom: '1.5rem', background: 'linear-gradient(45deg, #10b981, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        About Developer
                    </h1>

                    <div style={{
                        width: '120px',
                        height: '120px',
                        background: 'var(--bg-primary)',
                        borderRadius: '50%',
                        margin: '0 auto 1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                        border: '2px solid var(--accent-primary)'
                    }}>
                        👨‍💻
                    </div>

                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Damar Sadewa</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Tugas Akhir Praktikum Pemrograman Web Service</p>

                    <div style={{ textAlign: 'left', marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
                        <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>🛠️ Technology Stack</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
                            <div className="tech-item" style={techStyle}>🔹 React.js</div>
                            <div className="tech-item" style={techStyle}>🔹 Node.js & Express</div>
                            <div className="tech-item" style={techStyle}>🔹 MySQL Database</div>
                            <div className="tech-item" style={techStyle}>🔹 JSON Web Token</div>
                            <div className="tech-item" style={techStyle}>🔹 REST API Architecture</div>
                            <div className="tech-item" style={techStyle}>🔹 API Key Security (Hashed)</div>
                        </div>
                    </div>

                    <div style={{ marginTop: '3rem' }}>
                        <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>
                            "Dibuat dengan sepenuh hati dan 8 gelas kopi di Nostra ☕"
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const techStyle = {
    background: 'var(--bg-primary)',
    padding: '0.75rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-color)',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)'
};

export default AboutPage;
