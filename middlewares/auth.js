const jwt = require('jsonwebtoken');

const noCache = (req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma',        'no-cache');
    res.setHeader('Expires',       '0');
    next();
};

const isAuthanticated = (req,res,next) => {
    const token  = req.cookies.token;

    if(!token){
        return res.redirect("/login");
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch{
        res.clearCookie('token');
        return res.redirect("/login");
    }
}

const authorize = (...roles) => {
    return (req,res,next) =>{
        if(roles.includes(req.user.role)){
            next();
        }else{
            res.status(403).send('Access Denied ❌');
        }
    };
};

const alreadyLoggedIn = (req, res, next) => {
    const token = req.cookies?.token;

    if (!token) return next(); // no token → not logged in → continue

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // already logged in → send to their dashboard
        if (decoded.role === 'admin')   return res.redirect('/dashboard/admin');
        if (decoded.role === 'manager') return res.redirect('/dashboard/manager');
        return res.redirect('/dashboard/user');

    } catch {
        res.clearCookie('token'); // bad token → clear it
        next();                   // continue to login page
    }
};

module.exports = {
    isAuthanticated,
    authorize,
    noCache,
    alreadyLoggedIn ,
}