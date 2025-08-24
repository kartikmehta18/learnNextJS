import mongoose from "mongoose";

type ConnectionObject = {
  isConnected?: number;
};

const connection: ConnectionObject = {};

async function dbConnect(): Promise<void> {
  if (connection.isConnected) {
    console.log("Already  connected to db");
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI || "", {});
    connection.isConnected = db.connections[0].readyState;

    console.log("Connected to db succesfully");
  } catch (e) {
    console.log("error in connection", e);
    process.exit(1);
  }
}

export default dbConnect;
