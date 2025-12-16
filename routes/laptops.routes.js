import { Router } from "express";
import { createlaptop } from "../controllers/laptop.control.js";
import {authmiddleware} from "../middleware/auth.middleware.js";
const laptoprouter = Router();

laptoprouter.post('/create-laptop' , authmiddleware , createlaptop );


export default laptoprouter;


