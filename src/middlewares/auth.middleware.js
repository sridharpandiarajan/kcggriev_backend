const fakeAuth = (req, res, next) => {
  // TEMP: replace later with JWT
  req.user = {
    id: 1,
    role: 'STUDENT'
  };

  next();
};

module.exports = fakeAuth;
