const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    // defining a variable to hold the token
    let token;
    // checking if the authorization header exists and starts with "Bearer"
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
             // get token from authorization header
        token = req.headers.authorization.split(" ")[1];
        // verify the token using the secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // save user info
        req.user = decoded;
        next();

        }catch (error) {
        res.status(401).json({ message: "Unauthorized access" })
    }  
       
    } else {
    res.status(401).json({ message: "Unauthorized" })
}
}

const adminMiddleware = (req, res, next) => {
    try{
        // check if user exists and role is admin
        if(req.user && req.user.role === "admin") {
            next()
        } else {
            res(403).json({message: "Access denied, admin only"})
        }
    } catch (error) {
        res.status(401).json({message: "Unauthorized Access"});
    }
}
module.exports = {
  authMiddleware,
  adminMiddleware,
};