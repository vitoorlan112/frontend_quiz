import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';


let dbInstance: Database | null = null;

export async function openDb(): Promise<Database> {

  if (dbInstance) {
    return dbInstance;
  }
  

  dbInstance = await open({
    filename: './my-ecommerce.db', 
    driver: sqlite3.Database,
  });
  
  return dbInstance;
}


export async function initializeDb() {
  const db = await openDb();
  console.log('Database connected. Ensuring Product table exists...');
  
  await db.exec(`
    CREATE TABLE IF NOT EXISTS Product (
      id TEXT PRIMARY KEY,
      name TEXT,
      description TEXT,
      price REAL,
      imageUrl TEXT,
      createdAt TEXT,
      updatedAt TEXT
    );
  `);
  console.log('Product table initialization complete.');
}


initializeDb().catch(e => {
    console.error("FATAL ERROR: Failed to initialize SQLite database:", e);
});