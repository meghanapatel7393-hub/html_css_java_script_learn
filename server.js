
// This Way upload file without original name and extension
// const express = require('express');
// const multer = require('multer');
// const upload = multer({ dest: 'uploads/' });

// const app = express();
// const PORT = 3000;

// app.use(express.static(__dirname));

// app.post('/upload', upload.single('avatar'), (req, res) => {
//   res.send('File uploaded successfully!');
// });

// app.post('/submit', express.urlencoded({ extended: true }), (req, res) => {
//   res.send('Form submitted! Data: ' + JSON.stringify(req.body));
// });

// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });

// The code you provided is a Node.js server that uses the Express framework and the Multer middleware to handle file uploads.Here's a breakdown of the code:

//this way upload file with original name and extension
const express = require('express');  //This line imports the Express framework, which is a popular web application framework for Node.js.

const multer = require('multer'); //This line imports the Multer middleware, which is used to handle file uploads in Node.js.
const path = require('path'); //This line imports the built-in Node.js path module, which provides utilities for working with file and directory paths.

const app = express(); // This line creates an instance of the Express application.
const PORT = 3000; //This line sets the port number to 3000, which is the default port for HTTP.

app.use(express.static(__dirname)); // This line serves static files from the current directory (__dirname). This allows you to serve HTML, CSS, JavaScript, and other static assets.

// This line creates a disk storage configuration for Multer. It specifies the destination folder for uploaded files and the filename format.
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        // Keep original name and extension
        cb(null, file.originalname);
    }
});

const upload = multer({ storage: storage }); //This line creates a Multer instance with the disk storage configuration.

// This line sets up a route for handling file uploads. It listens for POST requests to the /upload endpoint and uses the upload.single('avatar') middleware to handle the file upload. The uploaded file is available in the req.file object.
app.post('/upload', upload.single('avatar'), (req, res) => {
    res.send('File uploaded successfully!');
});
// This line starts the server and listens for incoming requests on the specified port. It also logs a message to the console indicating that the server is running and the URL to access it.
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});