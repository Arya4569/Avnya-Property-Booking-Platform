
import mongoose from "mongoose"

const connectDB = async()=>{
try
{
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Mongogodb connected')

}catch(error){
  console.error("Mongodb connection failed:", error.message);
  console.log("To connect to database, please provide a valid MONGO_URI in backend/.env");
}
}
export default connectDB;