// import { Router } from 'express';
// import { registerUser, loginUser, resetPassword } from '../services/user.service';

// const router = Router();


// //הרשמה
// router.post('/register', async (req, res) => {
//   const { username, email, password } = req.body;
//   if (!username || !email|| !password) {
//     return res.status(400).json({ success: false, error: 'Missing username, email or password' });
//   }
//   const user = await registerUser(username,email, password);
//   if (!user) {
//     return res.status(409).json({ success: false, error: 'User already exists' });
//   }
//   res.json({ success: true, message: 'User registered successfully' });
// });


// //התחברות
// router.post('/login', async (req, res) => {
//   const { email, password } = req.body;
//   if (!email || !password) {
//     return res.status(400).json({ success: false, error: 'Missing email or password' });
//   }
//   const token = await loginUser(email, password);
//   if (!token) {
//     return res.status(401).json({ success: false, error: 'Invalid credentials' });
//   }
//   res.json({ success: true, token });
// });




// // איפוס סיסמא
// router.post('/reset-password', async (req, res) => {
//   const { email, newPassword } = req.body;

//   if (!email || !newPassword) {
//     return res.status(400).json({ success: false, error: 'Missing email or new password' });
//   }

//   try {
//     const result = await resetPassword(email, newPassword);

//     if (!result) {
//       return res.status(404).json({ success: false, error: 'User not found' });
//     }

//     res.json({
//       success: true,
//       message: 'Password reset successful',
//       token: result.token // אם אין טוקן, אפשר למחוק שורה זו
//     });

//   } catch (error) {
//     console.error('❌ Error in reset-password:', error);
//     res.status(500).json({ success: false, error: 'Server error' });
//   }
// });





// export default router;


import { Router } from 'express';
import { register, login, resetPasswordController } from '../controllers/user.controller';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/reset-password', resetPasswordController);

export default router;
