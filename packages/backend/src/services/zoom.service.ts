import { createClient } from '@supabase/supabase-js';
import { UUID } from 'crypto';
const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const EVENTS = 'cohort_events';
const USER_AT_EVENTS = 'event_registrations';


// export async function getUserEvent(id: UUID) {
//     debugger
//     // יוצרים אינסטנס של סופבייס עם הרשאות אדמין
//     const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    
//     // מסננים רק את האירועים שהתחילו היום
//     // זה נקרא לסנן דרך השאילתא (query), כי אנחנו מסננות את התוצאות כבר בבקשה לסופבייס ולא אחרי שהמידע חזר לקוד
//     const today = new Date();
//     // הגדרת חצות של היום הנוכחי
//     // כדי לוודא שאנחנו לא לוקחים אירועים שיהיו מחר או אחרי
//     const middNight = new Date(today);
//     middNight.setHours(0, 0, 0, 0);



//     // First, get the event IDs the user is registered for
//     const { data: registrations, error: regError } = await supabaseAdmin
//         .from('event_registrations')
//         .select('event_id')
//         .eq('user_id', id);
//     if (regError) {
//         console.error('Error fetching registrations:', regError);
//         throw regError;
//     }
//     console.log('cdcddcddc', registrations);

//     const eventIds = registrations?.map(r => r.event_id) || [];

//     console.log('eventIdsUpdated', eventIds);

//     if (eventIds.length === 0) {
        
//         return null;
//     }
    

//     // Now, fetch the next event for those IDs
// const now = new Date();
// const localIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString();
//     const { data: event, error } = await supabaseAdmin
//         .from('cohort_events')
//         .select('*')
//         .in('id', eventIds)
//         .gte('start_time', localIso) // Only events starting from now
//         .order('start_time', { ascending: true })
//         .limit(1);

//         console.log('event', event);
//     if (error) {
//         console.error('Error fetching event:', error);
//         throw error;
//     }
//     console.log('event[0]', event[0]);
//     return event && event.length>0 ? event : null;
// }
function getIsraelStartAndEndOfToday(): [Date, Date] {
  const now = new Date(); // הזמן הנוכחי לפי השרת

  // Israel is UTC+3 in summer
  const tzOffset = 180; // הפרש זמן בישראל, בשעות (3 שעות)

  // קביעת הזמן הנוכחי בישראל
  const israelNow = new Date(now.getTime() + tzOffset * 60000); // הוספת הפרש הזמן ל-UTC

  // חצות הלילה של אותו היום בישראל
  const israelMidnight = new Date(israelNow.getFullYear(), israelNow.getMonth(), israelNow.getDate(), 0, 0, 0);

  return [israelNow, israelMidnight];
}

export async function getAllUserEvent(id: UUID) {
const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
const { data: registrations, error: regError } = await supabaseAdmin
    .from('event_registrations')
    .select('event_id')
    .eq('user_id', id);
if (regError) {
    console.error('Error fetching registrations:', regError);
    throw regError;
}
const eventIds = registrations?.map(r => r.event_id) || [];

const now = new Date();
const startTimeIso = now.toISOString(); // עכשיו, UTC
const endOfDay = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 23, 59, 59));
const endTimeIso = endOfDay.toISOString();

    const { data: events, error } = await supabaseAdmin
    .from('cohort_events')
    .select('*')
    .in('id', eventIds)
    .gte('start_time', startTimeIso) // רק מהזמן הנוכחי והלאה
    .lt('start_time', endTimeIso)   // עד סוף היום
    .order('start_time', { ascending: true });

console.log('events', events);
if (error) {
    console.error('Error fetching events:', error);
    throw error;
}
    return events && events .length>0 ? events : null;
}
































    // const { data: registrations, error: regError } = await supabaseAdmin
    //     .from('event_registrations')
    //     // שולף את הפגישות ש:
    //     .select('event_id, event:cohort_events(start_time, end_time)')
    //     //של המשמש הנוכחי
    //     .eq('user_id', userId)
    //     //שעוד לא הסתיימו
    //     .gte('event.end_time', today.toISOString())
    //     //שהפגישות הן היום
    //     .lte('event.start_time', middNight.toISOString())
    // // .order('event.start_time', { ascending: true })
    // // //לוקח את הפגישה הכי קרובה לעכשיו
    // // .limit(1);

    // if (regError) throw regError;
    // if (!registrations || registrations.length === 0) return [];

    // console.log('registrations', registrations);

    // if (registrations && registrations.length > 0) {
        // מיון לפי זמן ההתחלה הקרוב ביותר
        // registrations.sort((a, b) =>
        //     new Date(a.event[0].start_time).getTime() - new Date(b.event[0].start_time).getTime()
        // );



        // const currentEvent = registrations[0];
        // //אם הנתונים על האירוע שגוי או שתבטלה הפגישה, מחזירים false
        // if (!Array.isArray(currentEvent.event) || currentEvent.event.length === 0 || !currentEvent.event[0].start_time) return false;


        // // מביאים את פרטי האירוע הקרוב 
        // const { data: ResultEvent, error: eventsError } = await supabaseAdmin
        //     .from(EVENTS)
        //     .select('*')
        //     .eq('id', currentEvent.event_id)

        // if (eventsError) throw eventsError;
        // return ResultEvent[0] || [];

