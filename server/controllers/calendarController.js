const { getAuthUrl, getToken, calendar } = require('../config/googleCalendar');

exports.getAuthUrl = (req, res) => {
  const url = getAuthUrl();
  res.json({ url });
};

exports.handleCallback = async (req, res) => {
  try {
    const { code } = req.query;
    const tokens = await getToken(code);
    res.json({ success: true, tokens });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.syncCalendar = async (req, res) => {
  try {
    const { accessToken } = req.body;
    // Implement calendar sync logic here
    res.json({ message: 'Calendar synced successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addEvent = async (req, res) => {
  try {
    const { summary, description, start, end } = req.body;
    
    const event = {
      summary,
      description,
      start: { dateTime: start },
      end: { dateTime: end },
    };
    
    const response = await calendar.events.insert({
      calendarId: 'primary',
      resource: event,
    });
    
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};