const express = require('express');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');
const cors = require('cors');
const crypto = require('crypto');

const users = {
  "user1@gmail.com": {
    "password": "password1",
    "name": "User Test 1",
    "mobile_phone": "088817264647",
    "gender": "M",
    "birthdate": "2000-01-01",
    "birthplace": "Tangerang",
    "address": "Graha Sudirman, Jl. Jenderal Sudirman No.1-3, Tangerang",
    "photo": "https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&q=70&fm=webp"
  },
  "user2@gmail.com": {
    "password": "password2",
    "name": "User Test 2",
    "mobile_phone": "08881234567",
    "gender": "M",
    "birthdate": "2002-02-02",
    "birthplace": "Jakarta",
    "address": "Jl. Gatot Subroto No.22, Jakarta Selatan",
    "photo": "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=1740&auto=format&fit=crop"
  },
};

const products = [
  {
    id: 1,
    title: 'Kemeja Flanel Pria',
    description: 'Kemeja flanel lengan panjang bahan katun premium',
    price: 149000,
    stock: 24,
    createdAt: '2025-01-05',
  },
  {
    id: 2,
    title: 'Celana Jeans Wanita',
    description: 'Celana jeans slim fit dengan bahan stretch lembut',
    price: 199000,
    stock: 15,
    createdAt: '2025-02-10',
  },
  {
    id: 3,
    title: 'Sneakers Sport',
    description: 'Sepatu olahraga ringan dan nyaman untuk aktivitas harian',
    price: 299000,
    stock: 8,
    createdAt: '2025-03-20',
  },
];

app.use(cors());
app.use(bodyParser.json());

// ===== LOGIN =====
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!users[email]) return res.status(401).json({ message: "Email tidak terdaftar" });

  if (users[email].password === password) {
    return res.status(200).json({ token: email + "|" + generateSecureRandomString(100) });
  }
  res.status(401).json({ message: "Email atau password salah" });
});

// ===== PROFILE =====
app.get('/profile', (req, res) => {
  let token = req.headers['authorization'];
  if (!token) return res.status(401).json({ message: "invalid token" });

  token = token.replace("Bearer ", "").split("|");
  const email = token[0];
  const user = users[email];
  if (!user) return res.status(401).json({ message: "invalid token" });

  return res.status(200).json(user);
});

// ===== USERS (SESUAI SESSION LOGIN) =====
app.get('/users', (req, res) => {
  let token = req.headers['authorization'];
  if (!token) return res.status(401).json({ message: "invalid token" });

  token = token.replace("Bearer ", "").split("|");
  const email = token[0];
  const user = users[email];
  if (!user) return res.status(401).json({ message: "invalid token" });

  // kirim hanya user yang sedang login
  return res.status(200).json({
    email,
    ...user,
  });
});

// ===== PRODUCTS =====
app.get('/products', (req, res) => {
  let token = req.headers['authorization'];
  if (!token) return res.status(401).json({ message: "invalid token" });

  token = token.replace("Bearer ", "").split("|");
  const email = token[0];
  if (!users[email]) return res.status(401).json({ message: "invalid token" });

  return res.status(200).json(products);
});

// ===== START SERVER =====
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

function generateSecureRandomString(length) {
  return crypto.randomBytes(Math.ceil(length / 2)).toString('hex').slice(0, length);
}
