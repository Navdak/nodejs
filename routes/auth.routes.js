import  Router from "express";
// import { registeredUser , loginuser } from "../controllers/auth.controller";
import { registeredUser, loginuser } from "../controllers/auth.controller.js";

const registeredroutes = Router();


registeredroutes.post("/register-user" , registeredUser);
registeredroutes.post ("/login-user" , loginuser);


export default registeredroutes;

