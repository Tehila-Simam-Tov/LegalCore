import { Router } from 'express';
import { registerUser, authenticateUser, resetPassword } from '../services/usersService';

const router = Router();


//הרשמה
router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, error: 'Missing username or password' });
  }
  const user = await registerUser(username, password);
  if (!user) {
    return res.status(409).json({ success: false, error: 'User already exists' });
  }
  res.json({ success: true, message: 'User registered successfully' });
});

//התחברות
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, error: 'Missing username or password' });
  }
  const token = await authenticateUser(username, password);
  if (!token) {
    return res.status(401).json({ success: false, error: 'Invalid credentials' });
  }
  res.json({ success: true, token });
});

// איפוס סיסמא
router.post('/reset-password', async (req, res) => {
  const { username, newPassword } = req.body;

  if (!username || !newPassword) {
    return res.status(400).json({ success: false, error: 'Missing username or new password' });
  }

  try {
    const result = await resetPassword(username, newPassword);

    if (!result) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.json({
      success: true,
      message: 'Password reset successful',
      token: result.token // אם אין טוקן, אפשר למחוק שורה זו
    });

  } catch (error) {
    console.error('❌ Error in reset-password:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});


export default router;
