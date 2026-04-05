import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import { fileURLToPath } from 'url';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const SECRET_KEY = 'playwright-practice-secret';

app.use(cors());
app.use(express.json());

// Load Swagger JSON
const swaggerDocument = JSON.parse(fs.readFileSync(path.join(__dirname, 'swagger.json'), 'utf8'));

// Serve Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// In-memory database
const products = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  description: `High-quality description for Product ${i + 1}. This is a great item for testing automation.`,
  price: Math.floor(Math.random() * 1000) + 10,
  category: ['Electronics', 'Clothing', 'Home', 'Books'][Math.floor(Math.random() * 4)],
  image: `https://picsum.photos/seed/prod${i + 1}/400/300`,
  rating: (Math.random() * 5).toFixed(1),
  reviews: Math.floor(Math.random() * 100)
}));

let carts: Record<string, any[]> = {};

// Middleware for auth
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Unauthorized: Token missing' });

  jwt.verify(token, SECRET_KEY, (err: any, user: any) => {
    if (err) return res.status(403).json({ error: 'Forbidden: Invalid token' });
    req.user = user;
    next();
  });
};

// --- API Routes ---

// Auth
app.post('/api/v1/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Bad Request: Username and password required' });
  }
  
  // Simulate slow loading
  setTimeout(() => {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ token, user: { username } });
  }, 1500);
});

// Products
app.get('/api/v1/products', (req, res) => {
  let { limit = 10, sort = 'id', category, search } = req.query;
  let filtered = [...products];

  if (category) {
    filtered = filtered.filter(p => p.category.toLowerCase() === (category as string).toLowerCase());
  }

  if (search) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes((search as string).toLowerCase()));
  }

  if (sort === 'price') {
    filtered.sort((a, b) => a.price - b.price);
  }

  const result = filtered.slice(0, Number(limit));
  res.json({ products: result, total: filtered.length });
});

app.get('/api/v1/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Not Found: Product not found' });
  res.json(product);
});

// Cart
app.get('/api/v1/cart', authenticateToken, (req: any, res) => {
  const userCart = carts[req.user.username] || [];
  res.json(userCart);
});

app.post('/api/v1/cart', authenticateToken, (req: any, res) => {
  const { productId, quantity = 1 } = req.body;
  if (!productId) return res.status(400).json({ error: 'Bad Request: Product ID required' });

  const product = products.find(p => p.id === productId);
  if (!product) return res.status(404).json({ error: 'Not Found: Product not found' });

  if (!carts[req.user.username]) carts[req.user.username] = [];
  
  const existing = carts[req.user.username].find(item => item.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    carts[req.user.username].push({ ...product, quantity });
  }
  
  res.status(201).json(carts[req.user.username]);
});

app.delete('/api/v1/cart/:itemId', authenticateToken, (req: any, res) => {
  const itemId = Number(req.params.itemId);
  if (!carts[req.user.username]) return res.status(404).json({ error: 'Not Found: Cart empty' });
  
  carts[req.user.username] = carts[req.user.username].filter(item => item.id !== itemId);
  res.json(carts[req.user.username]);
});

// Trigger Error
app.get('/api/v1/trigger-error', (req, res) => {
  res.status(500).json({ error: 'Internal Server Error: Something went wrong!' });
});

// --- Iframe Content ---
app.get('/iframe-form', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: sans-serif; padding: 20px; background: #f3f4f6; }
        input { width: 100%; padding: 8px; margin: 8px 0; border: 1px solid #ccc; border-radius: 4px; }
        button { background: #3b82f6; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; }
      </style>
    </head>
    <body>
      <h3>Iframe Contact Form</h3>
      <form id="iframe-form" onsubmit="event.preventDefault(); alert('Form submitted inside iframe!');">
        <input type="text" id="iframe-name" placeholder="Name" required>
        <input type="email" id="iframe-email" placeholder="Email" required>
        <button type="submit" id="iframe-submit">Submit</button>
      </form>
    </body>
    </html>
  `);
});

// --- Vite Integration ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
