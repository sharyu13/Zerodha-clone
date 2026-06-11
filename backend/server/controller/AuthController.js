const User = require("../Models/UserModel");
// const { createSecretToken } = require("../util/SecretToken");
const bcrypt = require("bcryptjs");

module.exports.Signup = async (req, res) => {
  console.log(req.body);
  try {
    const { username, email, password } = req.body;

    // Check if fields are empty
    if (!username || !email || !password) {
      return res.json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json({
        success: false,
        message: "User already exists",
      });
    }

    // Hash password
    //   console.log("Original Password:", password);
    //   console.log("Hashed Password:", hashedPassword);

    // Save user
    const Saveduser = await User.create({
      username,
      email,
      password,
    });

    console.log("Saved User:", Saveduser);
    res.status(201).json({
      success: true,
      message: "Signup successful",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};



module.exports.Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Entered Email:", email);
    console.log("Entered Password:", password);

    const user = await User.findOne({ email });

    console.log("User Found:", user);

    if (!user) {
      return res.json({
        success: false,
        message: "Invalid email or password",
      });
    }

    console.log("Entered Password:", password);
    console.log("Stored Hash:", user.password);

    const auth = await bcrypt.compare(password, user.password);

    console.log("Password Match:", auth);
    if (!auth) {
      return res.json({
        success: false,
        message: "Invalid email or password",
      });
    }

    return res.json({
      success: true,
      message: "Login Successful",
    });

  } catch (error) {
    console.log("Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};