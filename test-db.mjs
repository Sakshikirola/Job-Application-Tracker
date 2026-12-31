import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 10000,
});

try {
  await client.db("admin").command({ ping: 1 });
  console.log("CONNECTED");
} catch (e) {
  console.log("FAILED:", e.message);
} finally {
  await client.close();
}