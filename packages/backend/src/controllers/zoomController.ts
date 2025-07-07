import * as zoomService from '../services/zoom.service';
export const getUserEvent1 = async (req:any, res:any) => {
  try {
    debugger
    const userId = req.user.id; // Assuming user ID is available in req.user
    const event = await zoomService.getUserEvent(userId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'No upcoming event found for the user' });
    }
    return res.status(200).json({ success: true, data: event });
   } catch (error) 
   {
    console.error('Error in controller:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};