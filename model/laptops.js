// import mongoose from "mongoose";

//  const laptopSchema = new mongoose.Schema({
     
//     name : {
//         type : String,
//         required: true,
//     }

//     price: {
//         type: Number,
//         required: [true, "Price is required"],
//         min: [0, "Price cannot be negative"]
//     },

//     yearofproduction: {
//         type : String,
//         required : true,
//     }
//     date {
//         type : Date,
//         default:Date.now,
//     }

//  } {timestamp : true}) ;

//  const laptop = mongoose.model("laptop" ,laptopSchema);

//  export default laptop;

import mongoose from "mongoose";

const laptopSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Laptop name is required"],
        trim: true
    },
    brand: {
        type: String,
        required: [true, "Brand is required"],
        trim: true
    },
    price: {
        type: Number,
        required: [true, "Price is required"],
        min: [0, "Price cannot be negative"]
    },
    specifications: {
        type: String,
        required: false,
        trim: true
    },
    yearOfProduction: {
        type: Number,
        required: false,
        min: [1990, "Year must be after 1990"],
        max: [new Date().getFullYear(), "Year cannot be in the future"]
    }
}, {
    timestamps: true // Adds createdAt and updatedAt automatically
});

const Laptop = mongoose.model("Laptop", laptopSchema);
export default Laptop;