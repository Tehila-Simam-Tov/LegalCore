// import dotenv from 'dotenv';
// dotenv.config();

// process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0'; // 🚨 רק לפיתוח!

// import express from 'express';
// import cors from 'cors';
// import path from 'path';

// import scrollRoutes from './routes/scroll';
// import draftRoutes from './routes/draft';// Import the draft routes
// import profileRouter from './routes/profileRouter'
// import healthRoutes from './routes/health.routes';
// import { databaseService } from './services/database';
// import contributionRoutes from './routes/Contribution';
// import pillarsRoutes from './routes/pillar';
// import contentRoutes from './routes/content';
// import usersRoutes from './routes/user.routes';//בשביל הרשמה התחברות ואיפוס סיסמא
// import authMiddleware from './middlewares/authMiddleware';
// import authRoutes from './routes/authRoutes'; // <--- ייבוא הראוטר החדש לאימות
// import OurTeamRoutes from './routes/teamRoutes'; // Import the team routes
// import uploadRoute from './routes/upload';
// import eventRegistrationRouter from './routes/eventsRegistrationRoutes';
// import interviewSlotsRoute from './routes/interviewSlotsRoutes';
// import cohortRoute from './routes/cohortRoutes';
// import cohortEventRoute from './routes/cohortEventRoutes';
// import profileSearchRoutes from './routes/profileSearchRoutes';

// //import path from 'path';
//  import uploadFileRoutes from './routes/uploadFile'; // Import the upload file routes
// import  EmailContactFormService  from './services/EmailContactFormService'; // Import the contact service
// //נאוה מוסיפה בשביל איפוס סיסמא
// import resetRoutes from './routes/resetRoutes';
// import FormsRouter from './routes/Forms.routes';

// import zoomRoutes from './routes/zoom.routes'; // Import the zoom routes  
// import contributionFormsRouter from './routes/ContribtionForm';
// import cohortRoutes from './routes/cohorts';
// import applicationRoutes from './routes/applications';
// // import { deleteOldDrafts } from './services/draftService'; // Import the deleteOldDrafts function
// import { deleteOldDrafts } from './services/draftService.mock';

// const app = express();
// const PORT = process.env.PORT;
// const CORS_ORIGIN = process.env.CORS_ORIGIN;

// // Middleware
// app.use(cors({
//   origin: CORS_ORIGIN,
//   credentials: true
// }));

// // ⬅️ השורה החשובה שהוספנו
// app.use(express.json());

// // Routes
// app.use('/api/health', healthRoutes);
// app.use('/api/uploadFile', uploadFileRoutes);
// app.use('/api/users', usersRoutes); // הרשמה, התחברות, איפוס סיסמא
// app.use('/api/contribution', contributionRoutes);

// // חיבור הראוטים של הרשמה לאירועים לנתיב /api/eventsregistration
// //** */
// app.use('/api/eventsregistration', eventRegistrationRouter);

// //** */
// // חיבור הראוטים של האימות לנתיב /auth
// app.use('/auth', authRoutes); // <--- חיבור הראוטר החדש. כל בקשה ל-/auth/* תטופל על ידי authRoutes.

// app.use('/api/upload', uploadRoute);
// app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
// app.use('/api/scroll', scrollRoutes);
// app.use('/api/draft', draftRoutes);

// app.use('/api/content', contentRoutes);
// app.use('/api/profile', profileRouter);
// app.use('/api/pillars', pillarsRoutes);
// app.use('/api/our-team', OurTeamRoutes);
// app.use('/api/cohorts', cohortRoutes);
// app.use('/api/applications', applicationRoutes);
// app.use('/api/forms', FormsRouter);

// // app.use('/picture', express.static(path.join(__dirname, '../picture')));
// // app.use('/api/contribution-forms', contributionFormsRouter);

// //נאוה מוסיפה בשביל איפוס סיסמא
// app.use('/api/reset', resetRoutes);
// app.use('/api/contribution-forms', contributionFormsRouter);

// app.use('/api/zoom', zoomRoutes); // <--- חיבור הראוטר של Zoom
// app.use('/api/interviewslots', interviewSlotsRoute);
// app.use("/api/cohort", cohortRoute); // <--- חיבור הראוטר של קוהורט לנתיב /api/cohort
// app.use("/api/cohortevent", cohortEventRoute); // <--- חיבור הראוטר של קוהורט לאירועים לנתיב /api/cohortevent
// app.use('/api/profile-search', profileSearchRoutes);

// app.listen(PORT, async () => {
//   console.log(`🚀 Server running on port ${PORT}`);
//   console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
//   console.log(`🌐 CORS enabled for: ${CORS_ORIGIN}`);

//   // Initialize database with sample data if using Supabase
//   if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
//     console.log('🗄️ Initializing database...');
//     try {
//       databaseService.canInitialize();
//       try {
//         await databaseService.initializeSampleData();
//         console.log('✅ Database initialized successfully'); 
//         setInterval(() => {
//   deleteOldDrafts();
// }, 24 * 60 * 60 * 1000); // כל 24 שעות
//       } catch (error) {
//         console.error('❌ Database sample-data initialization failed');
//       }
//     } catch (error) {
//       console.error('❌ Database not connected');
//     }
//   } else {
//     console.log('📝 Using mock data - Supabase not configured');
//   }

// });

import dotenv from 'dotenv';

// Load environment variables
import formsRouter from './routes/Forms.routes';

import  EmailContactFrmRouter  from './routes/EmailContactFormRouter'; 
import faqRouter from './routes/faqRouter';
dotenv.config();

process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0'; // 🚨 רק לפיתוח

import express from 'express';
import cors from 'cors';

import scrollRoutes from './routes/scroll';
import draftRoutes from './routes/draft';// Import the draft routes
import profileRouter from './routes/profileRouter'
import healthRoutes from './routes/health.routes';
//import itemsRoutes from './routes/items.routes';
import { databaseService } from './services/database';
import contributionRoutes from './routes/Contribution'
import pillarsRoutes from './routes/pillar';
import contentRoutes from './routes/contentRoutes';
import usersRoutes from './routes/user.routes';//בשביל הרשמה התחברות ואיפוס סיסמא
import authMiddleware from './middlewares/authMiddleware';
import authRoutes from './routes/authRoutes'; // <--- ייבוא הראוטר החדש לאימות
import OurTeamRoutes from './routes/teamRoutes'; // Import the team routes
// import uploadRoute from './routes/upload';
import eventRegistrationRouter from './routes/eventsRegistrationRoutes';
// import interviewSlotsRoute from './routes/interviewSlotsRoutes';
import cohortRoute from './routes/cohortRoutes';
import cohortEventRoute from './routes/cohortEventRoutes';
import EventRoute from './routes/events'
import profileSearchRoutes from './routes/profileSearchRoutes';
import createDonationRouter from './routes/donationRoutes'; 
import atjRoutes from './routes/atjRoutes';

// import path from 'path';
//  import uploadFileRoutes from './routes/uploadFile'; // Import the upload file routes

// import path from 'path';
 import uploadFileRoutes from './routes/uploadFile'; // Import the upload file routes


import  EmailContactFormService  from './services/EmailContactFormService'; // Import the contact service

//נאוה מוסיפה בשביל איפוס סיסמא
import resetRoutes from './routes/resetRoutes';
import FormsRouter from './routes/Forms.routes';
import DonationRoute from './routes/donationsRouter';
import getPaypalClient from './utils/paypalClient'; 


import zoomRoutes from './routes/zoom.routes'; // Import the zoom routes  
import contributionFormsRouter from './routes/ContribtionForm';
import {cleanupOldDrafts, cleanupOldVersions} from './services/draftService'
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

// app.use('/api/uploadFile', uploadFileRoutes); // חיבור הראוטים של העלאת קבצים לנתיב /api/uploadFile
app.use('/api/users', usersRoutes);//בשביל הרשמה התחברות ואיפוס סיסמא

app.use('/api/faqs', faqRouter);

// app.use('/api/uploadFile', uploadFileRoutes);
app.use('/api/users', usersRoutes); // הרשמה, התחברות, איפוס סיסמא

app.use('/api/contribution', contributionRoutes);

app.use('/api/contact', EmailContactFrmRouter)

// חיבור הראוטים של הרשמה לאירועים לנתיב /api/eventsregistration
//** */
app.use('/api/eventsregistration', eventRegistrationRouter);

//** */
// חיבור הראוטים של האימות לנתיב /auth
app.use('/auth', authRoutes); // <--- חיבור הראוטר החדש. כל בקשה ל-/auth/* תטופל על ידי authRoutes.

// app.use('/api/upload', uploadRoute);
// app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
//app.use('/api/items', itemsRoutes);
app.use('/api/scroll', scrollRoutes);
app.use('/api/draft', draftRoutes);

app.use('/api/content', contentRoutes);
app.use('/api/profile', profileRouter);
app.use('/api/pillars', pillarsRoutes);
app.use('/api/our-team', OurTeamRoutes);

app.use('/api/forms', FormsRouter);

// app.use('/picture', express.static(path.join(__dirname, '../picture')));
app.use('/api/contribution-forms', contributionFormsRouter);

//נאוה מוסיפה בשביל איפוס סיסמא
app.use('/api/reset', resetRoutes);
app.use('/api/contribution-forms', contributionFormsRouter);

app.use('/api/zoom', zoomRoutes); // <--- חיבור הראוטר של Zoom
// app.use('/api/interviewslots', interviewSlotsRoute);
app.use("/api/cohort", cohortRoute); // <--- חיבור הראוטר של קוהורט לנתיב /api/cohort
app.use("/api/cohortevent", cohortEventRoute); // <--- חיבור הראוטר של קוהורט לאירועים לנתיב /api/cohortevent
app.use("/api/events", EventRoute);
app.use('/api/profile-search', profileSearchRoutes);
app.use('/api/donations',DonationRoute)
app.use('/api/atj', atjRoutes);
app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${CORS_ORIGIN}`);
  setInterval(() =>{
    cleanupOldDrafts();
    cleanupOldVersions(1); // Assuming 1 is the draftId, you might want to adjust this
  }, 24 * 60 * 60 * 1000); 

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
  try {
        const paypalClientInstance = getPaypalClient(); 
        console.log('✅ PayPal client initialized successfully!');

        app.use('/api/donations', createDonationRouter(paypalClientInstance)); 
        console.log('✅ Donation routes initialized.');

    } catch (error: any) {
        console.error('❌ Failed to initialize PayPal client:', error.message);
        console.error('Please check PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET in your .env file.');
    }
});



