import { createClient } from '@supabase/supabase-js';
import { UUID } from 'crypto';
const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const EVENTS = 'cohort_events';
const USER_AT_EVENTS = 'event_registrations';


export async function getUserEvent(userId: UUID) {
    debugger
    // יוצרים אינסטנס של סופבייס עם הרשאות אדמין
    const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // // מביאים את כל האירועים שהמשתמש רשום אליהם, ומסננים רק את האירועים של היום
    // const { data: registrations, error: regError } = await supabaseAdmin
    //     .from(USER_AT_EVENTS)
    //     .select('event_id, event:cohort_events(start_time)')
    //     .eq('user_id', userId);

    // מסננים רק את האירועים שהתחילו היום
    // זה נקרא לסנן דרך השאילתא (query), כי אנחנו מסננות את התוצאות כבר בבקשה לסופבייס ולא אחרי שהמידע חזר לקוד
    const today = new Date();
    // הגדרת חצות של היום הנוכחי
    // כדי לוודא שאנחנו לא לוקחים אירועים שיהיו מחר או אחרי
    const middNight = new Date(today);
    middNight.setHours(0, 0, 0, 0);




    // First, get the event IDs the user is registered for
    const { data: registrations, error: regError } = await supabaseAdmin
        .from('event_registrations')
        .select('event_id')
        .eq('user_id', userId);

    if (regError) {
        console.error('Error fetching registrations:', regError);
        throw regError;
    }

    const eventIds = registrations?.map(r => r.event_id) || [];

    console.log('eventIds', eventIds);
    if (eventIds.length === 0) {
        return null;
    }

    // Now, fetch the next event for those IDs
const now = new Date();
const localIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString();
    const { data: event, error } = await supabaseAdmin
        .from('cohort_events')
        .select('*')
        .in('id', eventIds)
        .gte('start_time', localIso) // Only events starting from now
        .order('start_time', { ascending: true })
        .limit(1);

        console.log('event', event);
    if (error) {
        console.error('Error fetching event:', error);
        throw error;
    }

    console.log('event[0]', event[0]);
    return event && event.length > 0 ? event[0] : null;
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

