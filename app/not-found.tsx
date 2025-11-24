import { Container, Button } from 'react-bootstrap';
import React from 'react';

export default function NotFound() {
  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Container className="text-center py-5">
        <div style={{ padding: '40px', borderRadius: '15px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', backgroundColor: '#ffffff' }}>
            <h1 className="display-1 fw-bold" style={{ color: '#dc3545', letterSpacing: '5px' }}>404</h1>
            <h2 className="mb-4 text-secondary">
                🔌 Rute Terputus
            </h2>
            
            <p className="lead mt-3 text-muted">
                Maaf, kami tidak dapat menemukan halaman atau produk elektronik yang Anda cari. 
                Sepertinya Anda tersesat di sirkuit digital!
            </p>
            
           
            <div className="my-5">
                <span style={{ fontSize: '8rem' }} role="img" aria-label="Disconnected Plug">
                    🔌
                </span>
            </div>

            <div className="mt-4">
                <Button variant="primary" href="/" size="lg">
                    Kembali ke Beranda
                </Button>
                <Button variant="outline-secondary" href="/products" size="lg" className="ms-3">
                    Lihat Inventaris Produk
                </Button>
            </div>
        </div>
      </Container>
    </div>
  );
}