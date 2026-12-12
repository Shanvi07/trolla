const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.getRegister = (req, res) => res.render("register", { message: req.flash("message") });

exports.postRegister = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            req.flash("message", "User already exists!");
            return res.redirect("/register");
        }

        await new User({ name, email, password }).save();

        req.flash("message", "Registered successfully! Please login.");
        return res.redirect("/login");
    } catch (error) {
        console.error("Error registering user:", error);
        req.flash("message", "An error occurred. Please try again.");
        return res.redirect("/register");
    }
};

exports.getLogin = (req, res) => res.render("login", { message: req.flash("message") });

exports.postLogin = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
        req.flash("message", "Invalid email or password!");
        return res.redirect("/login");
    }

    req.session.user = { id: user._id, name: user.name };
    res.redirect("/");
};

exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    });
};
 
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.session.user.id).select("-password");

        if (!user) {
            return req.session.destroy(() => res.redirect("/login"));
        }

        return res.render("profile", { user, message: req.flash("message") });
    } catch (error) {
        console.error("Error loading profile:", error);
        req.flash("message", "Could not load your profile.");
        return res.redirect("/");
    }
};