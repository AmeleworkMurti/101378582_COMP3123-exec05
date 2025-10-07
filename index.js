const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

// Middleware to parse JSON
app.use(express.json());

// Import user routes
const userRouter = require('./routes/users');

// Fixed the route prefix (was missing a slash)
app.use('/api/v1/user', userRouter);

/*
 Home route - serves home.html page
   - Create home.html in same folder
   - Add <h1>Welcome to ExpressJs Tutorial</h1>
*/
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'home.html'));
});

/*
 Error-handling middleware
   - Returns 500 page with message "Server Error"
*/
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Server Error');
});

//  Dynamic Port Binding
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Web Server is listening at port ${PORT}`);
});
