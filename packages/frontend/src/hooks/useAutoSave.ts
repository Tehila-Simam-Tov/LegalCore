// שרהלה
import { useState, useEffect, useRef } from 'react';

interface UseAutoSaveOptions {
  key: string; // מפתח ב-localStorage
  interval?: number; // מרווח שמירה במילישניות (ברירת מחדל: 0 - ללא שמירה תקופתית)
  debounceMs?: number; // זמן debounce במילישניות (ברירת מחדל: 5000ms - 5 שניות)
  saveOnBlur?: boolean; // שמירה על יציאה משדה (ברירת מחדל: false)
  blurDelayMs?: number; // השהייה לפני שמירה על יציאה משדה (ברירת מחדל: 5000ms)
}

export function useAutoSave<T>(initialData: T, options: UseAutoSaveOptions) {
  const { key, interval = 0, debounceMs = 5000, saveOnBlur = false, blurDelayMs = 5000 } = options;
  
  // state ראשי עם טעינה אוטומטית מה-localStorage
  const [data, setData] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved);
        console.log(`🔄 טוען נתונים שמורים עבור ${key}:`, parsed);
        return parsed;
      }
    } catch (error) {
      console.error(`❌ שגיאה בטעינת נתונים מ-localStorage עבור ${key}:`, error);
    }
    return initialData;
  });

  // refs לשמירת timers
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const blurTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastSavedRef = useRef<T>(data);
  const isInitializedRef = useRef(false);

  // פונקציה לשמירה ל-localStorage עם הגנה
  const saveToStorage = (dataToSave: T) => {
    try {
      // שמירה ראשית
      localStorage.setItem(key, JSON.stringify(dataToSave));
      
      // שמירת timestamp של השמירה האחרונה
      localStorage.setItem(`${key}_last_saved`, Date.now().toString());
      
      lastSavedRef.current = dataToSave;
      console.log(`💾 נשמר ל-localStorage עבור ${key}:`, dataToSave);
    } catch (error) {
      console.error(`❌ שגיאה בשמירה ל-localStorage עבור ${key}:`, error);
    }
  };

  // פונקציה לטעינה מה-localStorage
  const loadFromStorage = (): T | null => {
    try {
      // טעינה מהשמירה הראשית
      const saved = localStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved);
        console.log(`🔄 טוען נתונים שמורים עבור ${key}:`, parsed);
        return parsed;
      }
    } catch (error) {
      console.error(`❌ שגיאה בטעינת נתונים מ-localStorage עבור ${key}:`, error);
    }
    return null;
  };

  // פונקציה לעדכון הנתונים עם debounce
  const updateData = (newData: T | ((prev: T) => T)) => {
    setData(prev => {
      let updated: T;
      if (typeof newData === 'function') {
        updated = (newData as (prev: T) => T)(prev);
      } else {
        updated = newData;
      }
      
      // ביטול timer קודם אם יש
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }

      // הגדרת timer חדש עם debounce
      saveTimeoutRef.current = setTimeout(() => {
        saveToStorage(updated);
      }, debounceMs);

      return updated;
    });
  };

  // UNUSED CODE - פונקציה לשמירה על יציאה משדה (כבוי כי saveOnBlur = false)
  const handleBlur = () => {
    if (!saveOnBlur) return; // לא עובד כי saveOnBlur = false
    
    // ביטול timer קודם אם יש
    if (blurTimeoutRef.current) {
      clearTimeout(blurTimeoutRef.current);
    }

    // הגדרת timer חדש לשמירה על יציאה משדה
    blurTimeoutRef.current = setTimeout(() => {
      if (JSON.stringify(data) !== JSON.stringify(lastSavedRef.current)) {
        console.log(`👋 שמירה על יציאה משדה עבור ${key}`);
        saveToStorage(data);
      }
    }, blurDelayMs);
  };

  // UNUSED CODE - שמירה אוטומטית תקופתית (כבוי כי interval = 0)
  useEffect(() => {
    if (interval > 0) { // לא עובד כי interval = 0
      intervalRef.current = setInterval(() => {
        if (JSON.stringify(data) !== JSON.stringify(lastSavedRef.current)) {
          console.log(`⏰ שמירה אוטומטית תקופתית עבור ${key}`);
          saveToStorage(data);
        }
      }, interval);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [data, interval, key]);

  // UNUSED CODE - בדיקה תקופתית שהנתונים לא נמחקו (מיותר כי אין גיבויים)
  useEffect(() => {
    const checkDataIntegrity = () => {
      const currentData = localStorage.getItem(key);
      if (!currentData && isInitializedRef.current) {
        console.warn(`⚠️ נתונים נמחקו עבור ${key}, מנסה לשחזר מגיבוי...`);
        const restoredData = loadFromStorage(); // לא יעיל כי אין גיבויים
        if (restoredData) {
          setData(restoredData);
          saveToStorage(restoredData);
        }
      }
    };

    const integrityInterval = setInterval(checkDataIntegrity, 10000); // בדיקה כל 10 שניות - מיותר
    
    return () => clearInterval(integrityInterval);
  }, [key]);

  // ניקוי timers בעת unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      if (blurTimeoutRef.current) {
        clearTimeout(blurTimeoutRef.current);
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // שמירה מיידית בעת unmount אם יש שינויים
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (JSON.stringify(data) !== JSON.stringify(lastSavedRef.current)) {
        saveToStorage(data);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [data, key]);

  // UNUSED CODE - סימון שהקומפוננטה אותחלה (מיותר כי לא משתמשים בו)
  useEffect(() => {
    isInitializedRef.current = true;
  }, []);

  return {
    data,
    setData: updateData,
    // פונקציה לשמירה מיידית
    saveNow: () => saveToStorage(data),
    // פונקציה לשמירה על יציאה משדה
    handleBlur,
    // פונקציה לניקוי הנתונים השמורים
    clearSaved: () => {
      localStorage.removeItem(key);
      localStorage.removeItem(`${key}_last_saved`);
      console.log(`🗑️ נוקה localStorage עבור ${key}`);
    },
    // UNUSED CODE - פונקציה לשחזור מגיבוי (מיותר כי אין גיבויים)
    restoreFromBackup: () => {
      const restoredData = loadFromStorage(); // לא יעיל כי אין גיבויים
      if (restoredData) {
        setData(restoredData);
        return true;
      }
      return false;
    }
  };
} 