import dotenv from 'dotenv';

import contributionFormsRouter from './routes/C';

// Load environment variables
dotenv.config();

import  EmailContactFrmRouter  from './routes/EmailContactFormRouter'; 
import faqRouter from './routes/faqRouter';

import express from 'express';
import cors from 'cors';
// import healthRoutes from './routes/health';
// import itemsRoutes from './routes/items';
import scrollRoutes from './routes/scroll';
import profileRouter from './routes/profileRouter'
import healthRoutes from './routes/health.routes';
//import itemsRoutes from './routes/items.routes';
import { databaseService } from './services/database';
import contributionRoutes from './routes/Contribution'
import pillarsRoutes from './routes/pillar';
import contentRoutes from './routes/content';
import usersRoutes from './routes/user.routes';//בשביל הרשמה התחברות ואיפוס סיסמא
import authMiddleware from './middlewares/authMiddleware'; 
import authRoutes from './routes/authRoutes'; // <--- ייבוא הראוטר החדש לאימות
import OurTeamRoutes from './routes/teamRoutes'; // Import the team routes
import uploadRoute from './routes/upload';
import path from 'path';
 import uploadFileRoutes from './routes/uploadFile'; // Import the upload file routes
import formsRouter from './routes/formsRouter';

const app = express();
const PORT = process.env.PORT;
const CORS_ORIGIN = process.env.CORS_ORIGIN;

// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));
app.use(express.json());
app.use('/api/forms',formsRouter)
// Routes
app.use('/api/health', healthRoutes);
//app.use('/api/items',  itemsRoutes); 
app.use('/api/faqs', faqRouter);
app.use('/api/uploadFile', uploadFileRoutes); // חיבור הראוטים של העלאת קבצים לנתיב /api/uploadFile
app.use('/api/users', usersRoutes);//בשביל הרשמה התחברות ואיפוס סיסמא
app.use('/api/contribution', contributionRoutes);
app.use('/api/contribution-forms', contributionFormsRouter);
app.use('/api/contact', EmailContactFrmRouter)
//** */
// חיבור הראוטים של האימות לנתיב /auth
app.use('/auth',   authRoutes ); // <--- חיבור הראוטר החדש. כל בקשה ל-/auth/* תטופל על ידי authRoutes.

app.use('/api/upload', uploadRoute);
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
//app.use('/api/items', itemsRoutes);
app.use('/api/scroll', scrollRoutes);

app.use('/api/content', contentRoutes);
app.use('/api/profile', profileRouter);
app.use('/api/pillars', pillarsRoutes);
app.use('/api/our-team', OurTeamRoutes);


app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${CORS_ORIGIN}`);
  
  // Initialize database with sample data if using Supabase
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