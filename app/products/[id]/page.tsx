import { Container, Card, Button, Badge, Row, Col } from 'react-bootstrap';
import React from 'react';


const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
}


async function getProduct(id: string): Promise<Product> {
  
  const res = await fetch(`${API_URL}/api/products/${id}`, {
   
    cache: 'no-store' 
  });

  if (res.status === 404) {
   
    throw new Error('Produk tidak ditemukan'); 
  }
  
  if (!res.ok) {
    throw new Error('Gagal mengambil detail produk');
  }

  return res.json();
}


export default async function ProductDetailPage({ params }: { params: { id: string } }) {
    let product: Product;
    try {
        product = await getProduct(params.id);
    } catch (e: any) {

        if (e.message === 'Produk tidak ditemukan') {
            return (
                <Container className="my-5 text-center">
                    <h1 className="display-4 text-danger">404</h1>
                    <p className="lead">Produk dengan ID {params.id} tidak ditemukan.</p>
                    <Button variant="primary" href="/products">
                        Kembali ke Daftar Produk
                    </Button>
                </Container>
            );
        }
  
        throw e;
    }


    return (
        <Container className="my-5">
   
            <Button variant="outline-secondary" href="/products" className="mb-4">
                ← Kembali ke Daftar Produk
            </Button>
            
            <Card className="shadow-lg border-0">
                <Row className="g-0">
                    <Col md={5}>
                        <div style={{ height: '400px', overflow: 'hidden', backgroundColor: '#e9ecef' }}>
                            <img
                                src={product.imageUrl || `https://placehold.co/800x600/0d6efd/ffffff?text=${product.name.substring(0, 10)}`}
                                alt={product.name}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.onerror = null; 
                                    target.src = `https://placehold.co/800x600/6c757d/ffffff?text=ELEC+404`; 
                                }}
                            />
                        </div>
                    </Col>
                    <Col md={7}>
                        <Card.Body className="p-5">
                            <h1 className="display-4 mb-3">{product.name}</h1>
                            
                            <p className="lead text-primary fw-bold mb-4">
                                <Badge bg="success" className="me-2">Stok Tersedia</Badge>
                                Rp{product.price.toLocaleString('id-ID')}
                            </p>
                            
                            <h5 className="mt-4 mb-3 text-secondary">Deskripsi Produk</h5>
                            <p className="text-muted">
                                {product.description || 'Tidak ada deskripsi tersedia untuk produk ini.'}
                            </p>
                            
                            <div className="mt-5 d-grid gap-2">
                               
                                <Button variant="primary" size="lg" onClick={() => window.location.href = `/products/edit/${product.id}`}>
                                    ✏️ Edit Produk Ini
                                </Button>
                                <Button variant="outline-dark" href="/products">
                                    Lihat Produk Lainnya
                                </Button>
                            </div>
                        </Card.Body>
                    </Col>
                </Row>
            </Card>
        </Container>
    );
}