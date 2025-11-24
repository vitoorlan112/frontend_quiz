'use client';

import { Container, Card, Row, Col, Button, Carousel, Form, InputGroup } from 'react-bootstrap';
import React, { useState } from 'react';

export default function Home() {
  const nama = "Vito Orlando";
  const nim = "535240154";
  const topik = "Website E-Commerce Alat Elektronik";

  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchTerm.trim())}`;
    } else {
      window.location.href = `/products`;
    }
  };

  return (
    <div style={{ backgroundColor: '#f0f0f0', minHeight: '100vh' }}>

      {/* HEADER */}
      <Container fluid className="py-3 shadow-sm bg-white border-bottom">
        <div className="d-flex justify-content-between align-items-center container">
          <h5 className="mb-0 text-dark fw-bold">
            {nama} / {nim}
          </h5>
          <h5 className="mb-0 text-secondary small">
            {topik}
          </h5>
        </div>
      </Container>

      {/* HERO + SEARCH */}
      <Container className="my-5">
        <Card className="shadow-lg border-0 p-md-5 p-3" style={{ borderRadius: '15px', backgroundColor: '#ffffff' }}>

          <h1 className="display-4 fw-bold text-center mb-4" style={{ color: '#333' }}>
            Selamat Datang di {topik}
          </h1>

          <Form onSubmit={handleSearch} className="mb-5">
            <InputGroup size="lg" className="shadow-sm">
              <Form.Control
                type="text"
                placeholder="Cari produk elektronik: Laptop, Smartphone, Headphone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ borderRight: 'none', borderColor: '#343a40' }}
              />
              <Button variant="dark" type="submit" style={{ zIndex: 0 }}>
                Cari Sekarang
              </Button>
            </InputGroup>
          </Form>

          {/* CAROUSEL */}
          <Carousel indicators={true} controls={true} interval={4000} className="shadow-xl rounded-3 mb-5">

            <Carousel.Item style={{ height: '400px', backgroundColor: '#343a40', overflow: 'hidden', position: 'relative' }}>
              <img
                src="/images/carousel_laptop.png"
                alt="Laptop Promo"
                className="d-block w-100"
                style={{ height: '100%', objectFit: 'cover', opacity: 0.7 }}
              />
              <Carousel.Caption style={{ top: '50%', transform: 'translateY(-50%)', bottom: 'auto', textAlign: 'left' }}>
                <h6 className="text-uppercase text-warning fw-bold">Penawaran Eksklusif</h6>
                <h2 className="display-5 fw-bold">Laptop Terbaru</h2>
                <p className="lead">Dapatkan potongan hingga 30% untuk semua laptop gaming.</p>
                <Button variant="warning" onClick={() => window.location.href = "/products"}>Lihat Penawaran</Button>
              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item style={{ height: '400px', backgroundColor: '#007bff', overflow: 'hidden', position: 'relative' }}>
              <img
                src="/images/headphone.png"
                alt="Headphone Promo"
                className="d-block w-100"
                style={{ height: '100%', objectFit: 'cover', opacity: 0.7 }}
              />
              <Carousel.Caption style={{ top: '50%', transform: 'translateY(-50%)', bottom: 'auto', textAlign: 'left' }}>
                <h6 className="text-uppercase text-light fw-bold">Produk Baru</h6>
                <h2 className="display-5 fw-bold">Pre-order Headphone</h2>
                <p className="lead">Gratis aksesoris untuk 100 pembeli pertama.</p>
                <Button variant="light" onClick={() => window.location.href = "/products"}>Pre-Order Sekarang</Button>
              </Carousel.Caption>
            </Carousel.Item>

          </Carousel>
        </Card>
      </Container>

      {/* PRODUK POPULER */}
      <Container className="py-5">
        <h2 className="text-center mb-5 fw-bold text-dark">Produk Populer</h2>

        <Row xs={1} md={2} lg={4} className="g-4">

          {[
            { title: "Galaxy Z Flip7", price: "20.000.000", image: "/images/product_flip.png" },
            { title: "Galaxy S25 FE", price: "15.000.000", image: "/images/product_s25.png" },
            { title: "Galaxy Tab S11 Ultra", price: "18.000.000", image: "/images/product_tab.png" },
            { title: "Galaxy Buds3 FE", price: "2.500.000", image: "/images/product_buds.png" },
          ].map((product, index) => (
            <Col key={index}>
              <Card
                className="h-100 shadow-sm border-0 product-card-hover"
                onClick={() => window.location.href = "/products"}
                style={{
                  borderRadius: '10px',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >

                <div style={{ padding: '20px', backgroundColor: '#f9f9f9' }}>
                  <h5 className="text-center fw-bold text-dark mb-3">{product.title}</h5>

                  <div
                    className="image-container"
                    style={{ height: '250px', overflow: 'hidden', position: 'relative' }}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="img-fluid product-image"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        transition: 'transform 0.4s ease-in-out',
                      }}
                    />

                    {/* TOMBOL BELI MUNCUL SAAT HOVER */}
                    <div
                      className="buy-button-overlay"
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 0,
                        transition: 'opacity 0.3s ease-in-out'
                      }}
                    >
                      <Button
                        variant="dark"
                        size="lg"
                        style={{ borderRadius: '50px' }}
                        onClick={(e) => { e.stopPropagation(); window.location.href = "/products"; }}
                      >
                        Beli
                      </Button>
                    </div>

                  </div>
                </div>

                <Card.Body className="text-center">
                  <p className="text-success fw-bold fs-5">Rp {product.price}</p>
                </Card.Body>

              </Card>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-5">
          <Button variant="outline-dark" size="lg" onClick={() => window.location.href = "/products"}>
            Lihat Semua Produk
          </Button>
        </div>
      </Container>

      {/* FOOTER */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <small>&copy; 2025 {topik} | Dibuat oleh {nama}</small>
      </footer>

    </div>
  );
}
