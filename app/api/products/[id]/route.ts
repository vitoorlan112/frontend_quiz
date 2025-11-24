import { openDb } from '@/lib/db';
import { NextResponse } from 'next/server';


interface Params {
  params: { id: string };
}


export async function GET(request: Request, { params }: Params) {
  try {
    const db = await openDb();
    const product = await db.get('SELECT * FROM Product WHERE id = ?', params.id);

    if (!product) {
      return NextResponse.json({ error: 'Produk tidak ditemukan' }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json({ error: 'Gagal mengambil produk' }, { status: 500 });
  }
}


export async function PUT(request: Request, { params }: Params) {
  try {
    const db = await openDb();
    const { name, description, price, imageUrl } = await request.json();
    const updatedAt = new Date().toISOString();

    const result = await db.run(
      'UPDATE Product SET name = ?, description = ?, price = ?, imageUrl = ?, updatedAt = ? WHERE id = ?',
      name, description, price, imageUrl, updatedAt, params.id
    );

    if (result.changes === 0) {
      return NextResponse.json({ error: 'Produk tidak ditemukan atau tidak ada perubahan' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Produk berhasil diupdate', id: params.id });
  } catch (error) {
    return NextResponse.json({ error: 'Gagal mengupdate produk' }, { status: 500 });
  }
}


export async function DELETE(request: Request, { params }: Params) {
  try {
    const db = await openDb();
    const result = await db.run('DELETE FROM Product WHERE id = ?', params.id);

    if (result.changes === 0) {
      return NextResponse.json({ error: 'Produk tidak ditemukan' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Produk berhasil dihapus' });
  } catch (error) {
    return NextResponse.json({ error: 'Gagal menghapus produk' }, { status: 500 });
  }
}