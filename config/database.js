import { MongoClient } from 'mongodb';

let db;
let client;

export const connectToDatabase = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/claimdb';
    
    // QUITAR las opciones obsoletas
    client = new MongoClient(uri);
    
    await client.connect();
    db = client.db();
    
    // Crear índices para mejorar el rendimiento
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    await db.collection('users').createIndex({ identityDocument: 1 });
    await db.collection('claims').createIndex({ userEmail: 1 });
    await db.collection('claims').createIndex({ status: 1 });
    
    console.log('Conectado a MongoDB');
    return db;
  } catch (error) {
    console.error('Error al conectar con MongoDB:', error);
    throw error;
  }
};

export const getDatabase = () => {
  if (!db) {
    throw new Error('La base de datos no está conectada');
  }
  return db;
};

export const closeDatabase = async () => {
  if (client) {
    await client.close();
  }
};