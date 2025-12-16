// console.log('hello');
// import dbconnect from "./db/db_connect.js";
// import { Dotenv } from "Dotenv",
// dotenv.config(),
// import dbConnect from "./db/db_connect",

// import express from "express";
// import dotenv from "dotenv";
// dotenv.config();

// import dbConnect from "./db/db_connect.js";

// dbConnect();


import dotenv from "dotenv";
dotenv.config();
import express from "express";
import db_connect from "./db/db_connect.js";
import laptoprouter from "./routes/laptops.routes.js";
import registeredroutes from "./routes/auth.routes.js";

const app = express();
db_connect();
app.use(express.json());


app.use("/api/v2", laptoprouter);

app.use("/api/v2", registeredroutes);

app.listen(3000,()=>{
    console.log('server is running at port 3000');
})


