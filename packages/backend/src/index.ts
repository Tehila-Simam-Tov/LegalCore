import dotenv from 'dotenv';
dotenv.config();

process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0'; // 🚨 רק לפיתוח

import express from 'express';
import cors from 'cors';
import path from 'path';

// כל הייבוא של הראוטים והשירותים שלך:
import formsRouter from './routes/Forms.routes';
import EmailContactFrmRouter from './routes/EmailContactFormRouter';
import faqRouter from './routes/faqRouter';
import scrollRoutes from './routes/scroll';
import draftRoutes from './routes/draft';
import profileRouter from './routes/profileRouter';
import healthRoutes from './routes/health.routes';
import { databaseService } from './services/database';
import contributionRoutes from './routes/Contribution';
import pillarsRoutes from './routes/pillar';
import contentRoutes from './routes/contentRoutes';
import usersRoutes from './routes/user.routes';
import authRoutes from './routes/authRoutes';
import OurTeamRoutes from './routes/teamRoutes';
import eventRegistrationRouter from './routes/eventsRegistrationRoutes';
import cohortRoute from './routes/cohortRoutes';
import cohortEventRoute from './routes/cohortEventRoutes';
import EventRoute from './routes/events';
import profileSearchRoutes from './routes/profileSearchRoutes';
import createDonationRouter from './routes/donationRoutes';
import uploadFileRoutes from './routes/uploadFile';
import resetRoutes from './routes/resetRoutes';
import FormsRouter from './routes/Forms.routes';
import DonationRoute from './routes/donationsRouter';
import atjRoutes from './routes/atjRoutes';
import getPaypalClient from './utils/paypalClient';
import zoomRoutes from './routes/zoom.routes';
import contributionFormsRouter from './routes/ContribtionForm';
import cohortRoutes from './routes/cohorts';
import applicationRoutes from './routes/applications';
import receiptRouter from './routes/receiptRoutes'; // ודא שייצוא ראוטר קבלה תקין
import routerEmail from './routes/emailRout';
import { cleanupOldDrafts, cleanupOldVersions } from './services/draftService'; // שירות לניקוי טיוטות ישנות
import usersCommentsRoutes from './routes/usersComments'; // Import the users comments routes
import calendarEventsRouter from './routes/calendarEventsRouter';
import searchArticleRoutes from './routes/indexContentRoutes';
import loggerRoute from './routes/logger.route';
import cancelRoute from './routes/cancelDonationRoutes';


const app = express();
const PORT = process.env.PORT || 3001;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true,
}));
app.use(express.json());

// Static folders
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
app.use('/picture', express.static(path.join(__dirname, '../picture')));
//********************** */
import uploadFileRouter from './routes/uploadFile';

app.use('/api/access-calendar-events', calendarEventsRouter);

app.use('/api/upload', uploadFileRouter);
/**************************** */
// Routes setup
app.use('/api/send-report', routerEmail);
app.use('/api/forms', formsRouter);
app.use('/api/health', healthRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/faqs', faqRouter);
app.use('/api/contribution', contributionRoutes);
app.use('/api/contact', EmailContactFrmRouter);
app.use('/api/eventsregistration', eventRegistrationRouter);
app.use('/auth', authRoutes);
app.use('/api/scroll', scrollRoutes);
app.use('/api/draft', draftRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/profile', profileRouter);
app.use('/api/pillars', pillarsRoutes);
app.use('/api/our-team', OurTeamRoutes);
app.use('/api/cohorts', cohortRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/forms', FormsRouter);
app.use('/api/contribution-forms', contributionFormsRouter);
app.use('/api/reset', resetRoutes);
app.use('/api/zoom', zoomRoutes);
app.use('/api/cohort', cohortRoute);
app.use('/api/cohortevent', cohortEventRoute);
app.use('/api/events', EventRoute);
app.use('/api/profile-search', profileSearchRoutes);
app.use('/api/contribution-forms', contributionFormsRouter);
app.use('/api/donations', DonationRoute);
app.use('/api/atj', atjRoutes);
app.use('/api/donations/receipt', receiptRouter);
app.use('/api/usersComments', usersCommentsRoutes);
app.use('/api/searchArticle', searchArticleRoutes); //ראוטר חיפוש מאמרים
app.use('/api/logger', loggerRoute);

// app.use('/api/uploadFile', uploadFileRoutes); // אם תרצי להפעיל, תוציאי את הקומנט
const paypalClientInstance = getPaypalClient();
app.use('/api/donations', createDonationRouter(paypalClientInstance));
app.use('/api/cancel-standing-order', cancelRoute); // חבר את הראוטר לנתיב הבסיס שלו

setInterval(() => {
  cleanupOldDrafts();
  cleanupOldVersions(); // Assuming 1 is the draftId, you might want to adjust this
}, 24 * 60 * 60 * 1000);

// אתחול PayPal ושימוש בנתיב ה-donations עם האינסטנס שלו
(async () => {
  try {

    console.log('✅ PayPal client and donation routes initialized.');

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
          } catch {
            console.error('❌ Database sample-data initialization failed');
          }
        } catch {
          console.error('❌ Database not connected');
        }
      } else {
        console.log('📝 Using mock data - Supabase not configured');
      }
    });
  } catch (error: any) {
    console.error('❌ Failed to initialize PayPal client:', error.message);
    console.error('Please check PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET in your .env file.');
    process.exit(1);
  }
})();
//for commit
