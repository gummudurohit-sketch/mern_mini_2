const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

async function main() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("VillagePortal");
    const complaints = db.collection("complaints");

    // CREATE
    const result = await complaints.insertOne({
      name: "Rohit",
      village: "Cheepurupalle",
      issue: "Water Problem",
      status: "Pending"
    });

    console.log("\n===== CREATE =====");
    console.log("Complaint Added:", result.insertedId);

    // READ
    let data = await complaints.find().toArray();
    console.log("\n===== READ =====");
    console.log(data);

    // UPDATE
    await complaints.updateOne(
      { _id: result.insertedId },
      { $set: { status: "Resolved" } }
    );

    console.log("\n===== UPDATE =====");

    data = await complaints.find({ _id: result.insertedId }).toArray();
    console.log(data);

    // DELETE
    await complaints.deleteOne({
      _id: result.insertedId
    });

    console.log("\n===== DELETE =====");
    console.log("Complaint Deleted");

    // FINAL READ
    data = await complaints.find().toArray();
    console.log("\n===== FINAL DATA =====");
    console.log(data);

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();