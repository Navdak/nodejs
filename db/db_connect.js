// import mongoose from "mongoose";

// async function dbconnect() {
//     try {

//     await mongoose.connect(process.env.DATABASE_URL);
//       console.log("database connected successfully");
      
//     } catch (error) {
//         console.log(error);
        
//     }
// }

// export default dbconnect;





import mongoose from "mongoose";

async function dbConnect() {
    try {
        
        await mongoose.connect(process.env.DATABASE_URL);
        console.log('database connected');
        
    } catch (error) {
        console.log(error);
        
    }
}


export default dbConnect;