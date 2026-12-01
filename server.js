require('dotenv').config();

const express = require('express');
const multer = require('multer');

const path = require('path');
require('./config/db'); // opens the SQLite file and creates the tables

const authRoutes = require('./routes/authRoutes');
const fileRoutes = require('./routes/fileRoutes');
const viewRoutes = require('./routes/viewRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Serve static assets (CSS and client JS) from public 
app.use(express.static(path.join(__dirname, 'public')));

// Parse JSON request bodies (needed for login/register).
app.use(express.json());  // frontend to backend name email password

// UI
app.use('/', viewRoutes);

// backend logic
app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);

// Unknown API error
app.use('/api', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Central error handler (4 arguments = Express error middleware)
app.use((err, req, res, next) => {
  // Errors thrown by Multer (file too large, wrong field name, ...)
  if (err instanceof multer.MulterError) {
    const tooLarge = err.code === 'LIMIT_FILE_SIZE';
    return res
      .status(tooLarge ? 413 : 400)
      .json({ message: tooLarge ? 'File is too large' : `Upload error: ${err.message}` });
  }

  const status = err.status || 500;
  if (status >= 500) console.error(err);
  // Never leak internal error details to the client for 500s.
  res.status(status).json({ message: status >= 500 ? 'Server error' : err.message });
});

if (require.main === module){
    app.listen(PORT, () => console.log(`Application running on http://localhost:${PORT}`)); 
}
module.exports = app;