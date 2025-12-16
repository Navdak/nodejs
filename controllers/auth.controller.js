// import user from "../model/users.js";



// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";


// const registeredUser = async (req, res) => {

//     try {

//         const { name, email, password, confirmpassword } = req.body;

//         if (!name || !email || !password || !confirmpassword) {
//             return res.status(400).json({
//                 success: false,
//                 message: "input cant be empty",
//             });
//         }
//         if (password === !confirmpassword) {
//             return res.status(400).json({
//                 success: false,
//                 message: "invalid credentials",
//             });
//         }
//         const exitinguser = await user.findOne({ email });
//         if (exitinguser) {
//             return res.status(400).json({
//                 success: false,
//                 message: "user already exits",
//             });
//         }

//         const passlength = await bcrypt.genSalt(10);
//         const hashedpassword = await bcrypt.hash(password, passlength);

//         const newuser = await user.create({
//             name,
//             email,
//             hashedpassword,
//         })

//         return res.status(201).json({
//             success: true,
//             message: "registration successful !!",
//             data: newuser,
//         });


//     } catch (error) {
//         console.log(error);

//         return res.status(500).json({
//             success: false,
//             message: "erver error",
//         })
//     }

// }
// export {registeredUser};

// const loginuser = async (req,res) => {
//     try {
//         const {name , email , password } = req.body;

//         if (!name || !email || !password) {
//             return res.status(400).json({
//                 success : false,
//                 message : "input cant be empty",
//             });

//         }
//         const verifypassword = await bcrypt.compare(password , loginuser.password);
//         if (!verifypassword) {
//             return res.status(400).json({
//                 success: false,
//                 message : "invalid password",
//             });       
//         }

//         const accesstoken = await jwt.sign({
//             userid : logser.id ,
//             useremail : loguser.email,
//         } , process.env.JWT,{expiresin:"10m"});

//         return res.status(200).json({
//             success : true,
//             message : "login successful",
//            data:loguser,
//             accesstoken,
//         });

//     } catch (error) {
//           console.log(error);

//         return res.status(500).json({
//             success: false,
//             message: "server error",
//         })
//     }
    
// }
// export {loginuser};



import user from "../model/users.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// REGISTER USER
export const registeredUser = async (req, res) => {
  try {
    const { name, email, password, confirmpassword } = req.body;

    // 1. Validate input
    if (!name || !email || !password || !confirmpassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // 2. Confirm password match
    if (password !== confirmpassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    // 3. Check if user exists
    const existingUser = await user.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email is already registered",
      });
    }

    // 4. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 5. Create user
    const newUser = await user.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      data: newUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// LOGIN USER
export const loginuser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 2. Find user by email
    const loguser = await user.findOne({ email });
    if (!loguser) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    // 3. Compare password
    const verifyPassword = await bcrypt.compare(password, loguser.password);
    if (!verifyPassword) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }

    // 4. Generate JWT
    const accesstoken = jwt.sign(
      {
        userid: loguser._id,
        useremail: loguser.email,
      },
      process.env.JWT,
      { expiresIn: "10m" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: loguser,
      accesstoken,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};









