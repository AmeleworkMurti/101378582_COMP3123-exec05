const express = require('express');
const routerUser = express.Router();
const fs = require('fs');
const path = require('path');

// Helper function to load user.json
const getUserData = () => {
  const data = fs.readFileSync(path.join(__dirname, '../user.json'), 'utf8');
  return JSON.parse(data);
};

/*
- Return all details from user.json file to client as JSON format
*/
routerUser.get('/profile', (req, res, next) => {
  try {
    const user = getUserData();
    res.json(user);
  } catch (err) {
    next(err);
  }
});

/*
- /login route to accept username and password as JSON body
- Validate against user.json
*/
routerUser.post('/login', (req, res, next) => {
  try {
    const { username, password } = req.body;
    const user = getUserData();

    if (username !== user.username) {
      return res.json({ status: false, message: 'User Name is invalid' });
    }
    if (password !== user.password) {
      return res.json({ status: false, message: 'Password is invalid' });
    }

    res.json({ status: true, message: 'User Is valid' });
  } catch (err) {
    next(err);
  }
});

/*
- /logout route accepts username as URL param and displays message
*/
routerUser.get('/logout/:username', (req, res) => {
  const { username } = req.params;
  res.send(`<b>${username} successfully logged out.</b>`);
});

module.exports = routerUser;
