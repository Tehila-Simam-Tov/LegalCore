
import { supabase } from '../services/supabaseClient'
import { Request, Response } from 'express';

import { AddDonation, typeDonation,RecurringDonation } from '@base-project/shared/dist/models/donations';
import { create } from 'domain';
import { start } from 'repl';
import { log } from 'console';
import { date } from 'joi';
function addMonths(date: Date, months: number | undefined): Date {
    const newDate = new Date(date);
    if (months)
        newDate.setMonth(newDate.getMonth() + months);
    return newDate;
}





// קונטרולר להוספת תרומה
export const addDonation = async (req: Request, res: Response) => {
    try {
        const add = req.body as AddDonation;
        console.log(
            add
        );
        // בדיקת קיום תורם  
        let donor_id = null;
        if (add.donor_email || add.donor_name || add.is_anonymous) {
            //חיפוש תורם לפי דוא"ל 
            const { data: donorData, error: donorError } = await supabase
                .from('donors')
                .select('donor_id')
                .eq('donor_email', add.donor_email)
                .maybeSingle()

            if (donorError) {
                console.error('Error fetching donor:', donorError);
                return res.status(400).json({ error: donorError.message });
            }

            if (donorData) {
                donor_id = donorData.donor_id;
            } else {
                //בדיקה האם שדות החובה של התורם מלאים
                if ((!add.donor_email || !add.donor_name) && !add.is_anonymous) {
                    const missingFields = [];
                    if (!add.donor_email) missingFields.push('add.donor_email');
                    if (!add.donor_name) missingFields.push('add.donor_name');
                    return res.status(400).json({ error: `Missing required donor information: ${missingFields.join(' and ')} is required unless the donor is anonymous.` });
                }
                // אם לא נמצא תורם, ניצור אחד חדש
                const { data: newDonor, error: newDonorError } = await supabase
                    .from('donors')
                    .insert([{ donor_name: add.donor_name, donor_email: add.donor_email, is_anonymous: add.is_anonymous }])
                    .select('donor_id')
                    .single();

                if (newDonorError) {
                    console.error('Error creating new donor:', newDonorError);
                    return res.status(400).json({ error: newDonorError.message });
                }

                donor_id = newDonor.donor_id;
                console.log('New donor created with ID:', donor_id);
            }
        }
        else {
            console.error('Missing donor information');
        }
        //הוספת תרומה עם פרטי התורם
        // בדיקת שדות חובה
        const requiredFields = [
            { key: 'amount', value: add.amount },
            { key: 'currency', value: add.currency },
            { key: 'type', value: add.type },
            { key: 'status', value: add.status },
            { key: 'payment_provider_id', value: add.payment_provider_id }
        ];
       if (add.type === typeDonation['recurring']) {
              console.log('recurring');

        requiredFields.push({ key: 'times', value: add.times });
         requiredFields.push({ key: 'day_in_month', value: add.day_in_month });
        if(add.day_in_month&&(add.day_in_month<1|| add.day_in_month>28)){
            return res.status(400).json({ error: 'day_in_month must be between 1 and 28.' });
        }
   
    }
        
        const missing = requiredFields.filter(f => f.value === null || f.value === undefined);
        if (missing.length > 0) {
            const missingKeys = missing.map(f => f.key).join(', ');
            return res.status(400).json({ error: `Missing required fields: ${missingKeys} are null or undefined.` });
        }

 
    

        //הוספת תרומה אם זה לא הוראת קבע
        if (add.type ===typeDonation['one-time']) {
            const { data, error } = await supabase
                .from('donations')
                .insert([{
                    donor_id,
                    amount: add.amount,
                    currency: add.currency,
                    type: add.type,
                    status: add.status,
                    payment_provider_id: add.payment_provider_id,
                    metadata: add.metadata,
                    created_at: add.created_at
                }]);

            if (error) {
                console.log('Supabase error:', error, data); // הוספת הדפסת השגיאה
                return res.status(400).json({ error: error.message });
            }
            return res.status(201).json(data);
        }
        else if (add.type === typeDonation['recurring']) {
            //הוספת תרומה אם זה הוראת קבע  

            //הוספה לטבלת הוראות קבע
            const { data, error } = await supabase
                .from('standing_order')
                .insert([{
                    start_date: new Date(),
                    end_date: addMonths(new Date, add.times),
                    several_times: add.times,
                    day_in_month: add.day_in_month
                }]).select('standing_order_id').single()
                ;

            if (error) {
                console.log('Supabase error:', error, data); // הוספת הדפסת השגיאה
                return res.status(400).json({ error: error.message });
            }
            const standing_order_id = data.standing_order_id;


            if (standing_order_id) {
console.log(`Standing order created with ID: ${standing_order_id}`); 
                // הוספת תרומה עם הוראת קבע
                const { data, error } = await supabase
                    .from('donations')
                    .insert([{
                        donor_id,
                        amount: add.amount,
                        currency: add.currency,
                        type: add.type,
                        status: add.status,
                        payment_provider_id: add.payment_provider_id,
                        metadata: add.metadata,
                        created_at: add.created_at,
                        standing_order_id: standing_order_id
                    }]);

                if (error) {
                    console.log('Supabase error:', error, data); // הוספת הדפסת השגיאה
                    return res.status(400).json({ error: error.message });
                }
                return res.status(201).json(data);
            }
            else {
                console.error('Standing order ID is null');
                return res.status(400).json({ error: 'Failed to create standing order' });
            }
        }

    } catch (error) {
        console.error('Internal Server Error:', error); // הוספת הדפסת שגיאה כללית
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};
 const now = new Date();
    const isoDate = now.toISOString(); // המרת התאריך לפורמט ISO


//קונטרולר לקבלת כל התרומות בהוראת קבע עבור שימוש של pay pal

export const getActiveRecurringDonations = async (req: Request, res: Response) => {
   
    try {
        const { data, error } = await supabase
            .from('donations')
            .select(`
                donation_id,
                
                amount,
                currency,
                standing_order_id,
                 donor:donors (
                        donor_email,
                        donor_name
                    ),
                standing_order (
                    start_date,
                    end_date,
                    day_in_month,
                    is_active,  
                    several_times
                )
                    
            `)
            .eq('type', typeDonation['recurring'])
            .gt('standing_order.end_date', isoDate) // בודק שהתאריך סיום עדיין לא עבר
            .not('standing_order', 'is', null);

        if (error) {
            console.error('Error fetching active recurring donations:', error);
            return res.status(400).json({ error: error.message });
        }
        return res.status(200).json(data)
    } catch (error) {
        console.error('Internal Server Error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};

//קונטרולר לעדכון תרומה בהוראת קבע
 export const updateActualTimes = async (req: Request, res: Response) => {
    const { standing_order_id } = req.params;
    try {
        // קודם כל, נקבל את הערך הנוכחי של actual_times
        const { data: standingOrder, error: fetchError } = await supabase
            .from('standing_order')
            .select('actual_times')
            .eq('standing_order_id', standing_order_id) // הנחתי שהמזהה של הוראת הקבע הוא 'id'
            .single();

        if (fetchError) {
        
            return res.status(400).json({ error: "standing_order is not defind" });
    }
        // אם לא נמצא, נחזיר שגיאה
        if (!standingOrder) return res.status(404).json({ error: 'Standing order not found' });

        // עדכון actual_times לפלוס 1
        const updatedActualTimes = standingOrder.actual_times + 1;

        const { data, error } = await supabase
            .from('standing_order')
            .update({ actual_times: updatedActualTimes })
            .eq('standing_order_id', standing_order_id)
            .single();

        if (error) return res.status(400).json({ error: error.message });
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}
//קונטרולר לעדכון כל ההוראות קבע שעברו להם התאריך ללא פעילות
 export const updateStandingOrders = async (req: Request, res: Response) => {
    try {
        // קבלת התאריך הנוכחי
        const now = new Date();
        const isoDate = now.toISOString(); // המרת התאריך לפורמט ISO

        // עדכון כל ההוראות קבע שעברו להם התאריך ללא פעילות
        const { data, error } = await supabase
            .from('standing_order')
            .update({ is_active: false })
            .lt('end_date', isoDate) // בודק שהתאריך סיום עבר
            .select('*');

        if (error) {
            console.error('Error updating standing orders:', error);
            return res.status(400).json({ error: error.message });
        }

        return res.status(200).json(data);
    } catch (error) {
        console.error('Internal Server Error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
 }

 //קונטרולר לביטול הוראת קבע
 export const cancelStandingOrder= async (req: Request, res: Response) => {
    const {donor_email}=req.params
    try {
        // בדיקת קיום תורם
        const { data: donorData, error: donorError } = await supabase
            .from('donors')
            .select('donor_id')
            .eq('donor_email', donor_email)
            .maybeSingle();

        if (donorError) {
            return res.status(400).json({ error: donorError.message });
        }

        if (!donorData) {
            return res.status(404).json({ error: 'Donor not found' });
        }

        //קבלת כל המזההים של ההוראות קבע של התורם ע"פ שדה type
        const { data: standingOrders, error: standingOrderError } = await supabase
            .from('donations')
            .select(`standing_order_id,
                standing_order (
                    standing_order_id,
                    start_date,
                    end_date,
                    day_in_month,
                    is_active,
                    several_times
                )
                `)
            .eq('donor_id', donorData.donor_id)
            .eq('type', typeDonation['recurring'])
            .gt('standing_order.end_date', isoDate) 
            .not('standing_order', 'is', null);
        if (standingOrderError) {
            return res.status(400).json({ error: standingOrderError.message });
        }
        if (!standingOrders || standingOrders.length === 0) {
            return res.status(404).json({ error: 'No standing orders found for this donor' });
        }
        if( standingOrders){
          //עדכון שההוראת קבע נגמרה 
            const { data, error } = await supabase
                .from('standing_order')
                .update({end_date: new Date() }) // עדכון התאריך סיום להיום
                .in('standing_order_id', standingOrders.map(order => order.standing_order_id));

            if (error) {
                console.error('Error updating standing orders:', error);
                return res.status(400).json({ error: error.message });
            }
            return res.status(200).json({ message: 'Standing orders cancelled successfully', data });
        }

    } catch (error) {
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}
// קונטרולר לקבלת  כל התרומות
// export const getAllDonations = async (req: Request, res: Response) => {
//     try {
//         const { data, error } = await supabase
//             .from('donations')
//             .select('*');

//         if (error) {
//             return res.status(400).json({ error: error.message });
//         }

//         return res.status(200).json(data);
//     } catch (error) {
//         return res.status(500).json({ error: 'Internal Server Error' });
//     }
// };


//קונטרולר לקבלת תרומות לפי תורם
// export const getDonationsByDonor = async (req: Request, res: Response) => {
//     const donor_email = req.params.donor_email;

//     try {
//         // בדיקת קיום תורם
//         const { data: donorData, error: donorError } = await supabase
//             .from('donors')
//             .select('donor_id')
//             .eq('donor_email', donor_email)
//             .maybeSingle();

//         if (donorError) {
//             return res.status(400).json({ error: donorError.message });
//         }


//         if (!donorData) {
//             return res.status(404).json({ error: 'Donor not found' });


//         }
//         else {

//             // קבלת תרומות לפי תורם
//             const { data, error } = await supabase
//                 .from('donations')
//                 .select('*')
//                 .eq('donor_id', donorData.donor_id);

//             if (error) {
//                 return res.status(400).json({ error: error.message });
//             }

//             return res.status(200).json(data);
//         }
//     } catch (error) {
//         return res.status(500).json({ error: 'Internal Server Error' });
//     }

// }

// קונטרולר לקבלת תורמים
// export const getDonors = async (req: Request, res: Response) => {
//     try {
//         const { data, error } = await supabase
//             .from('donors')
//             .select('*');

//         if (error) {
//             return res.status(400).json({ error: error.message });
//         }

//         return res.status(200).json(data);
//     } catch (error) {
//         return res.status(500).json({ error: 'Internal Server Error' });
//     }
// };
//קונטרולר לקבלת תורם לפי דוא"ל
// export const getDonorByEmail = async (req: Request, res: Response) => {
//     const donor_email = req.params.donor_email;

//     try {
//         const { data, error } = await supabase
//             .from('donors')
//             .select('*')
//             .eq('donor_email', donor_email)
//             .maybeSingle();

//         if (error) {
//             return res.status(400).json({ error: error.message });
//         }

//         if (!data) {
//             return res.status(404).json({ error: 'Donor not found' });
//         }

//         return res.status(200).json(data);
//     } catch (error) {
//         return res.status(500).json({ error: 'Internal Server Error' });
//     }
// }

// קונטרולר לעדכון תרומה קיימת לפי מזהה תרומה
// export const updateDonation = async (req: Request, res: Response) => {
//     const { donation_id } = req.params;
//     const updates = req.body;
//     try {
//         const { data, error } = await supabase
//             .from('donations')
//             .update(updates)
//             .eq('donation_id', donation_id)
//             .single();
//         if (error) return res.status(400).json({ error: error.message });
//         return res.status(200).json(data);
//     } catch (error) {
//         return res.status(500).json({ error: 'Internal Server Error' });
//     }
// };
// TODO: לבדוק אם יש צורך להודיע על שגיאה אם התרומה לא קיימת או לא נמצאה
// קונטרולר למחיקת תרומה לפי מזהה תרומה
// export const deleteDonation = async (req: Request, res: Response) => {
//     const { donation_id } = req.params;
//     try {
//         const { error } = await supabase
//             .from('donations')
//             .delete()
//             .eq('donation_id', donation_id);
//         if (error) return res.status(400).json({ error: error.message });
//         return res.status(204).send();
//     } catch (error) {
//         return res.status(500).json({ error: 'Internal Server Error' });
//     }
// };


// קונטרולר לעדכון תכונה של תורם לפי מזהה תורם
// export const updateDonor = async (req: Request, res: Response) => {
//     const { donor_email } = req.params;
//     const updates = req.body; // מכיל את התכונה/ות שברצונך לעדכן
//     console.log(`Updating donor with email: ${donor_email} with updates:`, updates);
    
//     try {
//         const { data, error } = await supabase
//             .from('donors')
//             .update(updates) // עדכון תאריך העדכון
//             .eq('donor_email', donor_email)
//             .single();
//         if (error) return res.status(400).json({ error:"donor is not exist" });
//         return res.status(200).json(data);
//     } catch (error) {
//         return res.status(500).json({ error: 'Internal Server Error' });
//     }
// };

