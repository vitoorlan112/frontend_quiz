'use client';

import React, { useState, useEffect } from 'react';
import { Container, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';


interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
}


const getProductIdFromPath = (): string | null => {
    if (typeof window === 'undefined') return null;
    const pathSegments = window.location.pathname.split('/').filter(s => s);
  
    return pathSegments[pathSegments.length - 1] || null;
}

export default function EditProductPage() {
 
    const [productId, setProductId] = useState<string | null>(null);
    
   
    useEffect(() => {
        setProductId(getProductIdFromPath());
    }, []);

    const [formData, setFormData] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

  
    useEffect(() => {
        
        if (!productId) return; 

        const fetchProduct = async () => {
            try {
                const response = await fetch(`/api/products/${productId}`);
                if (!response.ok) {
                    throw new Error('Produk tidak ditemukan atau gagal dimuat.');
                }
                const data = await response.json();
                setFormData(data);
            } catch (err: any) {
                setError(err.message || 'Gagal mengambil data produk.');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [productId]); 

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => prev ? ({
            ...prev,
            [name]: name === 'price' ? parseFloat(value) || 0 : value,
        }) : null);
    };

 
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
       
        if (!formData || !productId) return; 

        setSaving(true);
        setError(null);
        setSuccess(null);

        try {
            const response = await fetch(`/api/products/${productId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Gagal mengupdate produk. Silakan coba lagi.');
            }

            setSuccess('Produk berhasil diperbarui! Anda akan dialihkan.');
            
          
            setTimeout(() => {
                window.location.href = `/products/${productId}`; 
            }, 2000);

        } catch (err: any) {
            console.error('Update Error:', err);
            setError(err.message || 'Terjadi kesalahan server saat menyimpan.');
        } finally {
            setSaving(false);
        }
    };

    if (loading || !productId) {
        return (
            <Container className="text-center my-5">
                <Spinner animation="border" variant="primary" className="me-2" />
                <p className="mt-2">Memuat data produk...</p>
            </Container>
        );
    }

    if (error && !formData) {
        return <Alert variant="danger" className="m-5">{error}</Alert>;
    }

    if (!formData) {
        return <Alert variant="danger" className="m-5">Produk dengan ID {productId} tidak ditemukan.</Alert>;
    }

    return (
        <Container className="my-5">
            <Button variant="outline-secondary" onClick={() => window.location.href = `/products/${productId}`} className="mb-4">
                ← Batalkan dan Kembali ke Detail
            </Button>

            <Card className="shadow-lg border-warning">
                <Card.Header className="bg-warning text-dark">
                    <h4 className="mb-0">✏️ Edit Produk: {formData.name}</h4>
                </Card.Header>
                <Card.Body>
                    {success && <Alert variant="success">{success}</Alert>}
                    {error && <Alert variant="danger">{error}</Alert>}

                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3" controlId="formName">
                            <Form.Label>Nama Produk</Form.Label>
                            <Form.Control
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="formPrice">
                            <Form.Label>Harga (Rp)</Form.Label>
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
                        <Form.Group className="mb-3" controlId="formDescription">
                            <Form.Label>Deskripsi</Form.Label>
                            <Form.Control
                                as="textarea"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="formImageUrl">
                            <Form.Label>URL Gambar</Form.Label>
                            <Form.Control
                                type="text"
                                name="imageUrl"
                                value={formData.imageUrl || ''}
                                onChange={handleChange}
                            />
                        </Form.Group>
                        
                        <Button variant="warning" type="submit" disabled={saving} className="mt-3">
                            {saving ? <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" /> : 'Simpan Perubahan'}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
}