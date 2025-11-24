'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, Spinner } from 'react-bootstrap';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
}


interface ProductFormProps {
  onProductCreated: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ onProductCreated }) => {
  const [formData, setFormData] = useState<Omit<Product, 'id'>>({
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

  
    if (!formData.name || formData.price <= 0) {
      setError("Nama produk dan harga harus diisi.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Gagal menambah produk. Coba lagi.');
      }

      const newProduct = await response.json();
      setSuccess(`Produk '${newProduct.name}' berhasil ditambahkan!`);
      
   
      setFormData({ name: '', description: '', price: 0, imageUrl: '' });
      
    
      onProductCreated();

    } catch (err: any) {
      console.error('API Error:', err);
      setError(err.message || 'Terjadi kesalahan server saat menyimpan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mb-5 shadow-sm border-primary">
      <Card.Header className="bg-primary text-white">
        <h5 className="mb-0">➕ Tambah Produk Elektronik Baru</h5>
      </Card.Header>
      <Card.Body>
        {success && <Alert variant="success">{success}</Alert>}
        {error && <Alert variant="danger">{error}</Alert>}
        
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Nama Produk <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Contoh: Smartphone Canggih X"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="formPrice">
                <Form.Label>Harga (Rp) <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  type="number"
                  name="price"
                  value={formData.price.toString()}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  required
                />
              </Form.Group>
            </Col>
          </Row>
          <Form.Group className="mb-3" controlId="formDescription">
            <Form.Label>Deskripsi</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Jelaskan spesifikasi dan keunggulan produk..."
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formImageUrl">
            <Form.Label>URL Gambar (Opsional)</Form.Label>
            <Form.Control
              type="text"
              name="imageUrl"
              value={formData.imageUrl || ''}
              onChange={handleChange}
              placeholder="http://example.com/image.jpg"
            />
          </Form.Group>
          
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" /> : 'Simpan Produk'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};



interface ProductListProps {
  products: Product[];
  onProductDeleted: (id: string) => void;
  onRefresh: () => void;
  loading: boolean;
  error: string | null;
}

const ProductList: React.FC<ProductListProps> = ({ products, onProductDeleted, onRefresh, loading, error }) => {
  const [deleteLoadingId, setDeleteLoadingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleDelete = async (id: string, name: string) => {
   
    if (!window.confirm(`Apakah Anda yakin ingin menghapus produk '${name}'?`)) {
      return;
    }
    
    setDeleteLoadingId(id);
    setDeleteError(null);

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Gagal menghapus produk. Silakan coba lagi.');
      }

      onProductDeleted(id);
      
    } catch (err: any) {
      console.error('Delete Error:', err);
      setDeleteError(err.message || 'Terjadi kesalahan saat menghapus.');
    } finally {
      setDeleteLoadingId(null);
    }
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" role="status" variant="secondary" className="me-2" />
        <p className="mt-2 text-secondary">Memuat data produk...</p>
      </div>
    );
  }
  
  if (error) {
    return <Alert variant="danger">Gagal memuat produk: {error}</Alert>;
  }

  if (products.length === 0) {
    return <Alert variant="info">Belum ada produk yang ditambahkan. Silakan gunakan form di atas!</Alert>;
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="text-secondary">Daftar Produk ({products.length})</h4>
        <Button variant="outline-secondary" size="sm" onClick={onRefresh}>
          <i className="fas fa-redo me-1"></i> Refresh
        </Button>
      </div>
      {deleteError && <Alert variant="warning">{deleteError}</Alert>}
      <Row xs={1} md={2} lg={3} className="g-4">
        {products.map((product) => (
          <Col key={product.id}>
            <Card className="h-100 shadow-sm transition duration-300 hover:shadow-lg">
              <div style={{ height: '180px', overflow: 'hidden', backgroundColor: '#f0f0f0' }}>
            
                <img 
                  src={product.imageUrl || `https://placehold.co/600x180/0d6efd/ffffff?text=ELEC`} 
                  alt={product.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null; 
                    target.src = `https://placehold.co/600x180/6c757d/ffffff?text=ELEC+404`; 
                  }}
                />
              </div>
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-truncate" title={product.name}>
                
                  <a href={`/products/${product.id}`} className="text-decoration-none text-dark hover:text-primary">
                    {product.name}
                  </a>
                </Card.Title>
                <Card.Text className="text-success fw-bold fs-5 mt-auto">
                  Rp{product.price.toLocaleString('id-ID')}
                </Card.Text>
                <div className="mt-3 d-flex gap-2">
                  <Button 
                    variant="info" 
                    size="sm" 
    
                    onClick={() => window.location.href = `/products/edit/${product.id}`}
                    className="flex-fill"
                  >
                    ✏️ Edit
                  </Button>
                  <Button 
                    variant="danger" 
                    size="sm" 
                    onClick={() => handleDelete(product.id, product.name)} 
                    disabled={deleteLoadingId === product.id}
                    className="flex-fill"
                  >
                    {deleteLoadingId === product.id ? (
                      <Spinner as="span" animation="border" size="sm" />
                    ) : (
                      '🗑️ Delete'
                    )}
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/products');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setProducts(data);
    } catch (err: any) {
      console.error("Fetch failed:", err);
      setError('Gagal memuat data dari server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleProductCreated = () => {
   
    fetchProducts();
  };

  const handleProductDeleted = (deletedId: string) => {
   
    setProducts(prev => prev.filter(p => p.id !== deletedId));
  };

  return (
    <Container className="my-5">
      <h1 className="mb-4 text-center text-primary">🛍️ Manajemen Produk E-Commerce</h1>
      <p className="text-center text-muted mb-5">Gunakan fitur CRUD di bawah untuk mengelola inventaris elektronik Anda.</p>
      
  
      <ProductForm onProductCreated={handleProductCreated} />
      
     
      <ProductList 
        products={products} 
        onProductDeleted={handleProductDeleted} 
        onRefresh={fetchProducts}
        loading={loading}
        error={error}
      />
    </Container>
  );
}