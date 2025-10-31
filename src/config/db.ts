import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const url =
      "mongodb+srv://admin:ajdk12789@cluster0.sjtr782.mongodb.net/linktree_node_typescript";
    const { connection } = await mongoose.connect(url);
    const url2 = `${connection.host}:${connection.port}`;
    console.log(`MongoDB conectado en  ${url2}`);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
  }
};

//Cuando entres vas a ver variables de entorno