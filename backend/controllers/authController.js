const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const createToken = (user) => jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1d' });

const register = async (req, res) => {
  const { username, email, fullname, password } = req.body;
  if (!username?.trim() || !email?.trim() || !fullname?.trim() || !password) return res.status(400).json({ message: 'Username, email, full name, and password are required.' });
  if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters.' });
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (username, email, fullname, password) VALUES ($1, $2, $3, $4)
       RETURNING id, username, email, fullname`,
      [username.trim(), email.trim().toLowerCase(), fullname.trim(), hashedPassword]
    );
    const user = result.rows[0];
    res.status(201).json({ message: 'Registration successful.', token: createToken(user), user });
  } catch (error) {
    console.error('Error registering user:', error);
    if (error.code === '23505') return res.status(409).json({ message: 'Username or email is already registered.' });
    res.status(500).json({ message: 'Unable to register user.' });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email?.trim() || !password) return res.status(400).json({ message: 'Email and password are required.' });
  try {
    const result = await pool.query('SELECT id, username, email, fullname, password FROM users WHERE email = $1', [email.trim().toLowerCase()]);
    if (result.rowCount === 0) return res.status(401).json({ message: 'Invalid email or password.' });
    const user = result.rows[0];
    if (!await bcrypt.compare(password, user.password)) return res.status(401).json({ message: 'Invalid email or password.' });
    const safeUser = { id: user.id, username: user.username, email: user.email, fullname: user.fullname };
    res.status(200).json({ message: 'Login successful.', token: createToken(safeUser), user: safeUser });
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ message: 'Unable to log in.' });
  }
};

module.exports = { register, login };
