exports.requireAuth = (req, res, next) => {
    if (!req.session.user) {
        req.flash("message", "Please log in to continue.");
        return res.redirect("/login");
    }
    return next();
};