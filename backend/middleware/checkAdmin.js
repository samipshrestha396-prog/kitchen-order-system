const checkAdmin = async (req, res, next) => {
  if (!req.user.isAdmin) {
    res.status(403).send({ error: "Unauthoried action" });
  }
  next();
};

export default checkAdmin;
