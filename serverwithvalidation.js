const express = require('express');
const multer = require('multer');
const path = require('path');
// /fs stands for File System.
const fs = require('fs'); // this line ads after change to use of this app.use(express.static('public')); 

/**
 * use of fs - File System module in Node.js is used to interact with the file system, such as creating, reading, updating, and deleting files and directories.
 * Read a file:
 * const data = fs.readFileSync('file.txt', 'utf-8');
  console.log(data);

  * Write to a file:
  * fs.writeFileSync('file.txt', 'Hello, world!', 'utf-8');
  * 
  * Append to a file:
  * fs.appendFileSync('file.txt', '\nAppended text', 'utf-8');
  * 
  * Create a directory:
  * fs.mkdirSync('newDir');
  * 
  * Delete a file:
  * fs.unlinkSync('file.txt');
  * 
  * Delete a directory:
  * fs.rmdirSync('newDir');
  * 
  * Check if a file or directory exists:
  * if (fs.existsSync('file.txt')) {
    console.log('File exists');
  }

    List all files in a directory:
    const files = fs.readdirSync('uploads');
    console.log(files);

 * 
 */

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
// app.use(express.static(__dirname)); // Serve static files from the current directory __dirname is a Node.js variable that represents the directory name of the current module. It provides the absolute path to the directory where the currently executing script resides. In other words, __dirname gives you the full path to the folder containing the JavaScript file that is being executed.

/**
 * Why app.use(express.static('public')) Is Better

✅ Security – It only exposes public/ folder to the web, not your whole project folder (which might include server.js, .env, node_modules etc.).

✅ Best practice – Express documentation recommends having a dedicated public/ folder for front-end assets (HTML, CSS, JS, images).

✅ Predictable – Your static files live in one place, separate from your back-end code.
 */

app.use(express.static('public'));

// this code line ads after change to use of this app.use(express.static('public')); means fs add after change project structure into public folder

const uploadsDir = path.join(__dirname, 'uploads'); // this line create upload folder in main project directory not in public directory

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const filename = file.originalname;
    cb(null, filename);
  },
});

const upload = multer({
  storage: storage,
  fileFilter: function (req, file, cb) {
    // Allow only image files
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed'));
    }
    cb(null, true);
  },
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
});

//this code change links to downloads folder to be handled by server
//serve audio files securely - this code change links to downloads folder to be handled by server and only allow .ogg files to be served
app.get('/audio/:filename', (req, res) => {
  const filePath = path.join(__dirname, 'Downloads', req.params.filename);
  if (path.extname(filePath) === '.ogg') {
    res.sendFile(filePath);
  } else {
    res.status(404).json({ error: 'File not found' });
  }
});

app.post('/upload', upload.single('avatar'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    res.json({ message: 'File uploaded successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/contact', upload.none(), (req, res) => {
  // Access form data from the request object
  const { name, email, message } = req.body;

  // Perform any necessary validation or processing
  if (!name || !email || !message) {
    res.status(400).json({ error: 'Please fill in all fields' });
    return;
  }

  // Process the form data
  // ...

  console.log('Form data received:');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Message:', message);
  // Send a response to the client
  res.status(200).json({ message: 'Form submitted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});