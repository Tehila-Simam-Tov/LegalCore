import { Request, Response, NextFunction } from 'express';

const authMiddleware = (req: Request, res: Response, next: NextFunction): Response | void => {
    // לוגיקה לאימות משתמשים, לדוגמה בדיקת טוקן
    const token = req.headers['authorization'];
    if (!token) {
        return res.status(403).json({ message: 'Forbidden' });
    }
    // כאן תוכל להוסיף קוד לבדוק את הטוקן
    next();
};

export default authMiddleware;
