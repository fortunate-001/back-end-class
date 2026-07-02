const userModel = require("../model/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) =>{
    try{
        const { name, email, password, role } = req.body;

        const finduser = await userModel.findOne({ email });

        if(finduser) {
            return res.status(400).json({ message: "User already exists"})
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({ name, email, password: hashedPassword, role: role })

        res.status(201).json({ message: "user registration successful" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userExist = await userModel.findOne({ email });

    if (!userExist) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    const isMatch = await bcrypt.compare(password, userExist.password );

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    const token = jwt.sign(
      { id: userExist._id, role: userExist.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "User successfully logged in.",
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getUserProfile = async (req, res) => {
    res.status(200).json({ message: "welcome to your profile!!!", user: req.user })
}


const deleteUser = async (req, res) => {
    try {
        const deletedUser = await userModel.findOneAndDelete({
            _id: req.params.id
        });

        if (!deletedUser) {
            return res.status(404).json({
                message: "user not found"
            });
        }

        res.status(200).json({
            message: "user deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}
module.exports = { registerUser, loginUser, getUserProfile, deleteUser };