const { MongoClient } = require("mongodb");

const uri =
  "PASTE_YOUR_MONGO_URI_HERE";

async function run() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("✅ Connected successfully!");
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

run();