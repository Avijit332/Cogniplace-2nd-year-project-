require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    if (!(process.env.JWT_SECRET || '').trim()) {
      throw new Error('JWT_SECRET is not defined in backend/.env.');
    }

    await connectDB();
    app.listen(PORT, () => {
      console.log(`CogniPlace API listening on http://localhost:${PORT}`);
      console.log(`Gemini AI configured: ${Boolean((process.env.GEMINI_API_KEY || '').trim()) ? 'YES' : 'NO (add GEMINI_API_KEY in backend/.env)'}`);
    });
  } catch (err) {
    console.error('Failed to start CogniPlace API:', err.message);
    process.exit(1);
  }
}

startServer();
