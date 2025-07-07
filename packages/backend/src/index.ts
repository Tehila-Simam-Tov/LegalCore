import dotenv from 'dotenv';
// Load environment variables
dotenv.config();

import express from 'express';
import cors from 'cors';
import path from 'path';

import scrollRoutes from './routes/scroll';
import profileRouter from './routes/profileRouter';
import healthRoutes from './routes/health.routes';
import { databaseService } from './services/database';
import contributionRoutes from './routes/Contribution';
import pillarsRoutes from './routes/pillar';
import contentRoutes from './routes/content';
import usersRoutes from './routes/user.routes'; // בשביל הרשמה התחברות ואיפוס סיסמא
import authMiddleware from './middlewares/authMiddleware';
import authRoutes from './routes/authRoutes'; // ראוטר חדש לאימות
import OurTeamRoutes from './routes/teamRoutes';
import uploadRoute from './routes/upload';
import uploadFileRoutes from './routes/uploadFile';
import resetRoutes from './routes/resetRoutes'; // לאיפוס סיסמא
import profileSearchRoutes from './routes/profileSearchRoutes';




const app = express();
const PORT = process.env.PORT;
const CORS_ORIGIN = process.env.CORS_ORIGIN;

// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));

// ⬅️ השורה החשובה שהוספנו
app.use(express.json());

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/uploadFile', uploadFileRoutes);
app.use('/api/users', usersRoutes); // הרשמה, התחברות, איפוס סיסמא
app.use('/api/contribution', contributionRoutes);
app.use('/auth', authRoutes); // כל בקשה ל-/auth/* תטופל על ידי authRoutes
app.use('/api/upload', uploadRoute);
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
app.use('/api/scroll', scrollRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/profile', profileRouter);
app.use('/api/pillars', pillarsRoutes);
app.use('/api/our-team', OurTeamRoutes);
app.use('/api/reset', resetRoutes);
app.use('/api/profiles', profileRouter);
app.use('/api/profile-search', profileSearchRoutes);


app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${CORS_ORIGIN}`);

  if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
    console.log('🗄️ Initializing database...');
    try {
      databaseService.canInitialize();
      try {
        await databaseService.initializeSampleData();
        console.log('✅ Database initialized successfully');
      } catch (error) {
        console.error('❌ Database sample-data initialization failed');
      }
    } catch (error) {
      console.error('❌ Database not connected');
    }
  } else {
    console.log('📝 Using mock data - Supabase not configured');
  }
});
