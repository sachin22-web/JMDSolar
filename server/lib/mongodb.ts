import { MongoClient, Db, Collection } from 'mongodb';

// MongoDB Atlas connection string with your provided credentials
const MONGODB_URI = 'mongodb+srv://JMD:admin1234@cluster0.forkdgd.mongodb.net/jmdinfinity?retryWrites=true&w=majority';

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return {
      client: cachedClient,
      db: cachedDb,
    };
  }

  try {
    const client = new MongoClient(MONGODB_URI);
    await client.connect();
    
    const db = client.db('jmdinfinity');
    
    cachedClient = client;
    cachedDb = db;
    
    console.log('Connected to MongoDB Atlas successfully');
    
    return {
      client,
      db,
    };
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

export async function getProductsCollection(): Promise<Collection> {
  const { db } = await connectToDatabase();
  return db.collection('products');
}

export interface Product {
  _id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  inStock: boolean;
  createdAt: Date;
  updatedAt: Date;
}
