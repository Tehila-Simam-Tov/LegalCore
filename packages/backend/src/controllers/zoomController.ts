import * as zoomService from '../services/zoom.service';
export const getUserEvent1 = async (req:any, res:any) => {
  try {
    debugger
     /*req.user.id*/
    const userId ="730d30aa-9f56-49b9-9447-760ae4165eca";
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