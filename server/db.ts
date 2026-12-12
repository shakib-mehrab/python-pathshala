import { MongoClient, type Collection, type Db, ObjectId } from "mongodb";

export type UserDoc = {
  _id: ObjectId;
  email: string;
  name: string;
  passwordHash: string;
  progress: Record<string, unknown> | null;
  createdAt: Date;
  updatedAt: Date;
};

// Reuse one connection across serverless invocations.
const g = globalThis as unknown as { _ppMongo?: Promise<MongoClient>; _ppIndexed?: boolean };

export const dbConfigured = () => Boolean(process.env.MONGODB_URI && process.env.AUTH_SECRET);

async function getDb(): Promise<Db> {
  if (!g._ppMongo) {
    const client = new MongoClient(process.env.MONGODB_URI!, { maxPoolSize: 5 });
    g._ppMongo = client.connect();
    g._ppMongo.catch(() => (g._ppMongo = undefined));
  }
  const client = await g._ppMongo;
  return client.db(process.env.MONGODB_DB || "python_pathshala");
}

export async function users(): Promise<Collection<UserDoc>> {
  const col = (await getDb()).collection<UserDoc>("users");
  if (!g._ppIndexed) {
    await col.createIndex({ email: 1 }, { unique: true });
    g._ppIndexed = true;
  }
  return col;
}

export { ObjectId };
