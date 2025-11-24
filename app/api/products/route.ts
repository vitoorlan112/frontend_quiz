import { NextResponse } from 'next/server';
import { openDb } from '@/lib/db'; 
import { randomUUID } from 'crypto';

interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
    createdAt: string;
    updatedAt: string;
}


export async function GET() {
  try {
    const db = await openDb();
  
    const products = await db.all<Product[]>('SELECT * FROM Product ORDER BY createdAt DESC');
    return NextResponse.json(products);
  } catch (error) {
    console.error('API Error in GET /api/products:', error);

    return NextResponse.json({ error: 'Gagal mengambil produk dari database.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const db = await openDb();
    const { name, description, price, imageUrl } = await request.json();
    const id = randomUUID();
    const now = new Date().toISOString();

    await db.run(
      'INSERT INTO Product (id, name, description, price, imageUrl, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
      id, name, description, price, imageUrl || null, now, now
    );

    return NextResponse.json({ id, name, description, price, imageUrl, createdAt: now, updatedAt: now }, { status: 201 });
  } catch (error) {
    console.error('API Error in POST /api/products:', error);
    return NextResponse.json({ error: 'Gagal menambahkan produk ke database.' }, { status: 500 });
  }
}