// import { createClient, SupabaseClient } from '@supabase/supabase-js';
// import { Item } from '@base-project/shared';

import { createClient } from "@supabase/supabase-js";

// export class DatabaseService {
//   private readonly tableName = 'items';
//   private supabase: SupabaseClient | null = null;

//   private getClient(): SupabaseClient {
//     if (!this.supabase) {
//       const supabaseUrl = process.env.SUPABASE_URL;
//       const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

//       if (!supabaseUrl || !supabaseKey) {
//         throw new Error('Missing Supabase configuration. Please check your environment variables.');
//       }

//       this.supabase = createClient(supabaseUrl, supabaseKey);
//     }
//     return this.supabase;
//   }

//   canInitialize(): boolean {
//     return this.getClient() !== null;
//   }

//   async getAllItems(): Promise<Item[]> {
//     try {
//       const { data, error } = await this.getClient()
//         .from(this.tableName)
//         .select('*')
//         .order('created_at', { ascending: true });

//       if (error) {
//         console.error('Database error fetching items:', error);
//         throw new Error('Failed to fetch items from database');
//       }

//       return data || [];
//     } catch (error) {
//       console.error('Error in getAllItems:', error);
//       throw error;
//     }
//   }

//   async getItemById(id: string): Promise<Item | null> {
//     try {
//       const { data, error } = await this.getClient()
//         .from(this.tableName)
//         .select('*')
//         .eq('id', id)
//         .single();

//       if (error) {
//         if (error.code === 'PGRST116') {
//           return null; // Item not found
//         }
//         console.error('Database error fetching item:', error);
//         throw new Error('Failed to fetch item from database');
//       }

//       return data;
//     } catch (error) {
//       console.error('Error in getItemById:', error);
//       throw error;
//     }
//   }

//   async createItem(item: Omit<Item, 'id'>): Promise<Item> {
//     try {
//       const { data, error } = await this.getClient()
//         .from(this.tableName)
//         .insert([item])
//         .select()
//         .single();

//       if (error) {
//         console.error('Database error creating item:', error);
//         throw new Error('Failed to create item in database');
//       }

//       return data;
//     } catch (error) {
//       console.error('Error in createItem:', error);
//       throw error;
//     }
//   }

//   // Initialize database with sample data if empty
//   async initializeSampleData(): Promise<void> {
//     try {
//       const items = await this.getAllItems();
      
//       if (items.length === 0) {
//         console.log('Initializing database with sample data...');
        
//         const sampleItems = [
//           { name: 'Laptop', type: 'Electronics', amount: 1200 },
//           { name: 'Coffee Beans', type: 'Food', amount: 25 },
//           { name: 'Office Chair', type: 'Furniture', amount: 350 },
//           { name: 'Notebook', type: 'Stationery', amount: 15 }
//         ];

//         for (const item of sampleItems) {
//           await this.createItem(item);
//         }
        
//         console.log('Sample data initialized successfully');
//       }
//     } catch (error) {
//       console.error('Failed to initialize sample data:', error);
//       // Don't throw the error, just log it
//     }
//   }
// }

// export const databaseService = new DatabaseService();






// הגדרת ממשק Item — תתאימי לפי ההגדרה שלך ב-@base-project/shared
export interface Item {
  id: string;
  name: string;
  type: string;
  amount: number;
}


const supabaseUrl = process.env.SUPABASE_URL!;// הוספה!!!!!!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY!;//הוספה!!!!!

export const supabase = createClient(supabaseUrl, supabaseKey);//הוספה!!!!!

export class DatabaseService {
  private sampleItems: Item[] = [
    { id: '1', name: 'Laptop', type: 'Electronics', amount: 1200 },
    { id: '2', name: 'Coffee Beans', type: 'Food', amount: 25 },
    { id: '3', name: 'Office Chair', type: 'Furniture', amount: 350 },
    { id: '4', name: 'Notebook', type: 'Stationery', amount: 15 }
  ];

  // מכיוון שאין חיבור אמיתי, הפונקציה הזו תחזיר תמיד true
  canInitialize(): boolean {
    return true;
  }

  // מחזיר את כל הפריטים מתוך הזיכרון
  async getAllItems(): Promise<Item[]> {
    try {
      // מחזיר עותק של המערך כדי למנוע שינוי חיצוני ישיר
      return [...this.sampleItems];
    } catch (error) {
      console.error('Error in getAllItems:', error);
      throw error;
    }
  }

  // מחפש פריט לפי id במערך הפנימי
  async getItemById(id: string): Promise<Item | null> {
    try {
      const found = this.sampleItems.find(item => item.id === id);
      return found || null;
    } catch (error) {
      console.error('Error in getItemById:', error);
      throw error;
    }
  }

  // יוצר פריט חדש במערך הפנימי, עם id אוטומטי
  async createItem(item: Omit<Item, 'id'>): Promise<Item> {
    try {
      const newItem: Item = {
        id: (this.sampleItems.length + 1).toString(),
        ...item
      };
      this.sampleItems.push(newItem);
      return newItem;
    } catch (error) {
      console.error('Error in createItem:', error);
      throw error;
    }
  }

  // אתחול נתוני הדמיה - כאן כבר יש נתונים אז לא עושים כלום
  async initializeSampleData(): Promise<void> {
    try {
      if (this.sampleItems.length === 0) {
        console.log('Initializing sample data...');
        // אפשר להוסיף פריטים כאן אם רוצים, כרגע לא צריך כי כבר יש
        console.log('Sample data initialized successfully');
      } else {
        console.log('Sample data already initialized');
      }
    } catch (error) {
      console.error('Failed to initialize sample data:', error);
    }
  }
}

export const databaseService = new DatabaseService();

