
import { todo } from 'node:test';
import {supabase} from '../services/supabaseClient'
import { Request, Response } from 'express';



// קונטרולר להוספת תרומה
export const addDonation = async (req: Request, res: Response) => {
  try {
    const {  amount, currency,timestamp, type,status, payment_provider_id, metadata,is_anonymous,donor_email,
      donor_name } = req.body;
  console.log(
      "amount:", amount,
      "currency:", currency,
      "timestamp:", timestamp,
      "type:", type,
      "status:", status,
      "payment_provider_id:", payment_provider_id,
      "metadata:", metadata,
      "is_anonymous:", is_anonymous,
      "donor_email:", donor_email,
      "donor_name:", donor_name
  );
      // בדיקת קיום תורם  
      let donor_id = null;
      if (donor_email || donor_name || is_anonymous) {    
          //חיפוש תורם לפי דוא"ל 
          const { data: donorData, error: donorError } = await supabase
              .from('donors')
              .select('donor_id')
              .eq('donor_email', donor_email)
              .maybeSingle()
      
          if (donorError) {
              console.error('Error fetching donor:', donorError);
              return res.status(400).json({ error: donorError.message });
          }
      
          if (donorData) {
              donor_id = donorData.donor_id;
          } else {
              //בדיקה האם שדות החובה של התורם מלאים
              if((!donor_email||!donor_name)&&!is_anonymous){
              const missingFields = [];
              if (!donor_email) missingFields.push('donor_email');
              if (!donor_name) missingFields.push('donor_name');
              return res.status(400).json({ error: `Missing required donor information: ${missingFields.join(' and ')} is required unless the donor is anonymous.` });
              }
              // אם לא נמצא תורם, ניצור אחד חדש
              const { data: newDonor, error: newDonorError } = await supabase
              .from('donors')
              .insert([{ donor_name: donor_name, donor_email: donor_email, is_anonymous }])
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
          else{
               console.error('Missing donor information');
          }   
  //הוספת תרומה עם פרטי התורם
  // בדיקת שדות חובה
  const requiredFields = [
    { key: 'amount', value: amount },
    { key: 'currency', value: currency },
    { key: 'type', value: type },
    { key: 'status', value: status },
    { key: 'payment_provider_id', value: payment_provider_id }
  ];
  const missing = requiredFields.filter(f => f.value === null || f.value === undefined);
  if (missing.length > 0) {
    const missingKeys = missing.map(f => f.key).join(', ');
    return res.status(400).json({ error: `Missing required fields: ${missingKeys} are null or undefined.` });
  } 
   const { data, error } = await supabase
        .from('donations')
        .insert([{  donor_id,
      amount,
      currency,
      timestamp,
      type,
      status,
      payment_provider_id,
      metadata,
      }]);
  
      if (error) {
        console.log('Supabase error:', error,data); // הוספת הדפסת השגיאה
        return res.status(400).json({ error: error.message });
      }
  
      return res.status(201).json(data);
    } catch (error) {
      console.error('Internal Server Error:', error); // הוספת הדפסת שגיאה כללית
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  };


// קונטרולר לקבלת  כל התרומות
export const getAllDonations = async (req:Request, res:Response) => {
  try {
    const { data, error } = await supabase
      .from('donations')
      .select('*');

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};


//קונטרולר לקבלת תרומות לפי תורם
export const getDonationsByDonor = async (req: Request, res: Response)  => {
  const donor_email = req.params.donor_email;
    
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
        else{
    
        // קבלת תרומות לפי תורם
        const { data, error } = await supabase
        .from('donations')
        .select('*')
        .eq('donor_id', donorData.donor_id);
    
        if (error) {
        return res.status(400).json({ error: error.message });
        }
    
        return res.status(200).json(data);
    } 
    }catch (error) {
        return res.status(500).json({ error: 'Internal Server Error' });
    }

    }   

// קונטרולר לקבלת תורמים
export const getDonors = async (req:Request, res:Response) => {
  try {
    const { data, error } = await supabase
      .from('donors')
      .select('*');

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};
//קונטרולר לקבלת תורם לפי דוא"ל
export const getDonorByEmail = async (req: Request, res: Response) =>   {
    const donor_email = req.params.donor_email;
    
    try {
        const { data, error } = await supabase
        .from('donors')
        .select('*')
        .eq('donor_email', donor_email)
        .maybeSingle();
    
        if (error) {
        return res.status(400).json({ error: error.message });
        }
    
        if (!data) {
        return res.status(404).json({ error: 'Donor not found' });
        }
    
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ error: 'Internal Server Error' });
    }   
}

// קונטרולר לעדכון תרומה קיימת לפי מזהה תרומה
export const updateDonation = async (req: Request, res: Response) => {
  const { donation_id } = req.params;
  const updates = req.body;
  try {
    const { data, error } = await supabase
      .from('donations')
      .update(updates)
      .eq('donation_id', donation_id)
      .single();
    if (error) return res.status(400).json({ error: error.message });
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};
// TODO: לבדוק אם יש צורך להודיע על שגיאה אם התרומה לא קיימת או לא נמצאה
// קונטרולר למחיקת תרומה לפי מזהה תרומה
export const deleteDonation = async (req: Request, res: Response) => {
  const { donation_id } = req.params;
  try {
    const { error } = await supabase
      .from('donations')
      .delete()
      .eq('donation_id', donation_id);
    if (error) return res.status(400).json({ error: error.message });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};


// קונטרולר לעדכון תכונה של תורם לפי מזהה תורם
export const updateDonor = async (req: Request, res: Response) => {
  const { donor_id } = req.params;
  const updates = req.body; // מכיל את התכונה/ות שברצונך לעדכן
  try {
    const { data, error } = await supabase
      .from('donors')
      .update(updates)
      .eq('donor_id', donor_id)
      .single();
    if (error) return res.status(400).json({ error: error.message });
    if (!data) return res.status(404).json({ error: 'Donor not found' });
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

// קונטרולר לקבלת סכום כולל של תרומות לכל תורם
export const getTotalDonationsByDonor = async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('donations')
      .select('donor_id, amount')
    if (error) return res.status(400).json({ error: error.message });

    const totals: { [key: string]: number } = {};
    data?.forEach((donation: any) => {
      totals[donation.donor_id] = (totals[donation.donor_id] || 0) + donation.amount;
    });
    return res.status(200).json(totals);
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

// קונטרולר לקבלת תרומות לפי טווח תאריכים
export const getDonationsByDateRange = async (req: Request, res: Response) => {
  const { from, to } = req.query;
  try {
    const { data, error } = await supabase
      .from('donations')
      .select('*')
      .gte('timestamp', from)
      .lte('timestamp', to);
    if (error) return res.status(400).json({ error: error.message });
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

// קונטרולר לקבלת X התרומות האחרונות במערכת
export const getRecentDonations = async (req: Request, res: Response) => {
  const limit = Number(req.query.limit) || 10;
  try {
    const { data, error } = await supabase
      .from('donations')
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(limit);
    if (error) return res.status(400).json({ error: error.message });
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
    }
}