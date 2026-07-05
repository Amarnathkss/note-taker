import mongoose from "mongoose"

export const connectDB = async (params) => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("MongoDB Connected succesfully");
        
    } catch (error) {
        console.log("Error connecting to MongoDB", error);
        process.exit(1)
    }
}
// mongodb+srv://amarnathks:IWLKAsVHN0vfesLo@cluster0.smwm0zr.mongodb.net/?appName=Cluster0