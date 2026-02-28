const express = require('express');
const helmet  = require('helmet');
const compression = require('compression');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// Security headers — no HSTS
app.use(helmet({
  hsts: false,
  contentSecurityPolicy: false,
  frameguard: { action: 'deny' },
  xssFilter: true,
  noSniff: true,
}));

// Trust Cloudflare proxy (real IPs)
app.set('trust proxy', 1);

// Compression
app.use(compression());

// Static files
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '1d', etag: true,
}));

// All routes → index.html (single page)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🎬 TCMU → http://localhost:${PORT}`);
});