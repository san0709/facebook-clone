const jwt = require("jsonwebtoken");
const User = require("../models/User"); // ⚠️ Capital U important

const protect = async (req, res, next) => {
    let token;

    // 1️⃣ Authorization header check
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            // 2️⃣ Token extract pannrom
            token = req.headers.authorization.split(" ")[1];

            // 3️⃣ Token verify pannrom
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 4️⃣ User details attach pannrom
            req.user = await User.findById(decoded.id).select("-password");

            // 5️⃣ NEXT STEP ALLOW ⭐⭐⭐
            return next();
        } catch (error) {
            return res.status(401).json({ message: "Token invalid" });
        }
    }

    // 6️⃣ Token illa na
    return res.status(401).json({ message: "No token, access denied" });
};

module.exports = protect;
