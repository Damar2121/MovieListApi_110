import React from 'react';
import Navbar from '../components/Navbar';

const DocsPage = () => {
    return (
        <div className="docs-page">
            <Navbar />
            <div className="container" style={{ padding: '4rem 2rem' }}>
                <div className="docs-header center" style={{ marginBottom: '4rem' }}>
                    <h1>Dokumentasi API</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Semua yang Anda butuhkan untuk integrasi dengan Movie List API</p>
                </div>

                <div className="docs-content" style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '4rem' }}>
                    {/* Sidebar Navigation */}
                    <div className="docs-sidebar" style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
                        <ul style={{ listStyle: 'none' }}>
                            <li style={{ marginBottom: '1rem' }}><a href="#intro" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '500' }}>Pendahuluan</a></li>
                            <li style={{ marginBottom: '1rem' }}><a href="#auth" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Autentikasi</a></li>
                            <li style={{ marginBottom: '1rem' }}><a href="#endpoints" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Endpoints</a></li>
                            <li style={{ marginBottom: '1rem' }}><a href="#errors" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Error Codes</a></li>
                        </ul>
                    </div>

                    {/* Main Content */}
                    <div className="docs-main">
                        <section id="intro" style={{ marginBottom: '4rem' }}>
                            <h2 style={{ marginBottom: '1rem' }}>Pendahuluan</h2>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                                Movie List API menyediakan antarmuka lengkap untuk mengambil metadata film.
                                Baik Anda sedang membangun layanan streaming, situs ulasan film, atau proyek pribadi,
                                API kami memberikan akses cepat dan andal ke data yang Anda butuhkan.
                            </p>
                        </section>

                        <section id="auth" style={{ marginBottom: '4rem' }}>
                            <h2 style={{ marginBottom: '1rem' }}>Autentikasi</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                                Semua request API harus diautentikasi menggunakan API Key. Anda bisa mendapatkan API Key dari Dashboard setelah mendaftar.
                                Sertakan key Anda di header <code>x-api-key</code> pada setiap request.
                            </p>

                            <div className="code-example">
                                <pre>
                                    {`curl -H "x-api-key: API_KEY_ANDA" \\
  http://localhost:5000/api/titles?title=Inception`}
                                </pre>
                            </div>
                        </section>

                        <section id="endpoints" style={{ marginBottom: '4rem' }}>
                            <h2 style={{ marginBottom: '1.5rem' }}>Endpoints</h2>

                            <div className="endpoint" style={{ marginBottom: '3rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <span style={{ background: 'var(--accent-primary)', padding: '0.25rem 0.75rem', borderRadius: '4px', fontWeight: 'bold' }}>GET</span>
                                    <code style={{ fontSize: '1.1rem' }}>/api/titles</code>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Mencari film berdasarkan judul atau tahun.</p>

                                <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Query Parameters</h4>
                                <table className="simple-table" style={{ width: '100%', marginBottom: '1.5rem' }}>
                                    <thead>
                                        <tr>
                                            <th>Parameter</th>
                                            <th>Tipe</th>
                                            <th>Deskripsi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><code>title</code></td>
                                            <td>string</td>
                                            <td>Judul film yang ingin dicari.</td>
                                        </tr>
                                        <tr>
                                            <td><code>year</code></td>
                                            <td>number</td>
                                            <td>Filter film berdasarkan tahun rilis.</td>
                                        </tr>
                                    </tbody>
                                </table>

                                <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Contoh Response</h4>
                                <div className="code-example">
                                    <pre>
                                        {`{
  "success": true,
  "data": [
    {
      "item_id": 1687,
      "title": "Inception (2010)"
    }
  ],
  "count": 1,
  "usage": {
      "limit": 50,
      "used": 12,
      "remaining": 38
  }
}`}
                                    </pre>
                                </div>
                            </div>
                        </section>

                        <section id="errors">
                            <h2 style={{ marginBottom: '1rem' }}>Error Codes</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                                API menggunakan kode status HTTP standar untuk menunjukkan keberhasilan atau kegagalan request.
                            </p>
                            <ul style={{ color: 'var(--text-secondary)', marginLeft: '1.5rem' }}>
                                <li><code style={{ color: 'var(--accent-success)' }}>200 OK</code> - Request berhasil.</li>
                                <li><code style={{ color: 'var(--accent-error)' }}>400 Bad Request</code> - Parameter tidak lengkap.</li>
                                <li><code style={{ color: 'var(--accent-error)' }}>401 Unauthorized</code> - API Key tidak valid atau tidak ditemukan.</li>
                                <li><code style={{ color: 'var(--accent-error)' }}>429 Too Many Requests</code> - Batas harian terlampaui.</li>
                            </ul>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DocsPage;
