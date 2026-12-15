const auth = (req , res ,next)=>{
    const token = req.headers.authorization;

    if(token !== "Bearer my-secret-token"){
        res.status(401).json({
            message : "Unauthorizes"
        });
    }

    next();
};

export default auth;