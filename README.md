# Personalized AI Story Teller 🎙️✨

A web application that generates personalized AI-powered stories and narrates them in selectable voices. Built using **React, Node.js, TypeScript, Supabase**, and integrated with **Murf AI** and **Gemini API** for story generation and voice synthesis.

---

## Features

- Generate unique stories based on a **user-provided theme or title**.
- Choose from **5 different AI-generated voices** for narration.
- **Real-time voice narration** using Murf AI.
- **Secure API key management** with environment variables.
- Modern **React + TypeScript frontend** with **Node.js backend**.
- Data management via **Supabase**.

---

## Demo Video

🎥 [Watch the working demo here]([https://drive.google.com/file/d/1i3eh-0ls27Jy0Lbof70W24QoWi8AIw_r/view?usp=drive_link]) *(replace `#` with your video link)*

---

## Tech Stack

- **Frontend:** React, TypeScript
- **Backend:** Node.js, Express
- **Database:** Supabase
- **Voice Agent:** Murf AI
- **Story Generation:** Gemini API
- **Others:** dotenv for environment variables, axios for HTTP requests

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/personalized-ai-story-teller.git
cd personalized-ai-story-teller
2. Install dependencies
Backend
bash
Copy code
cd server
npm install
Frontend
bash
Copy code
cd ../client
npm install
3. Configure environment variables
Create a .env file in the server folder and add the following:

env
Copy code
GEMINI_API_KEY=your_gemini_api_key
MURF_API_KEY=your_murf_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
⚠️ Important: Never commit your .env file. API keys must remain private.

4. Run the application
Backend
bash
Copy code
cd server
npm run dev
Frontend
bash
Copy code
cd client
npm start
Open your browser at http://localhost:3000 to view the app.

Usage
Enter a story theme or title.

Click Generate Story.

Select a voice from the available options.

Click Play Story to listen to your personalized narrated story.

Folder Structure
bash
Copy code
personalized-ai-story-teller/
├─ client/               # React frontend
├─ server/               # Node.js backend
├─ .env                  # Environment variables (not committed)
├─ README.md             # Project documentation
API Details
Gemini API (Story Generation)
Endpoint: /generate-story

Method: POST

Body:

json
Copy code
{
  "title": "Your Story Theme"
}
Response:

json
Copy code
{
  "story": "Generated story text here..."
}
Murf AI (Voice Synthesis)
Endpoint: /synthesize-voice

Method: POST

Body:

json
Copy code
{
  "voice": "voice_name",
  "text": "story_text_here"
}
Response: URL or audio stream of narrated story.

Security
All API keys are managed using .env environment variables.

Keys are never committed to the repository.

HTTPS is recommended for deployment.

Repository Tag
murf-ai

Contributing
Contributions are welcome! Please submit a pull request or open an issue for suggestions and improvements.

License
This project is licensed under the MIT License.

Made with ❤️ using AI technologies and React.

yaml
Copy code

---

If you want, I can also create a **more visually appealing version** of this README with **badges, GIF demo embed, and collapsible sections** that looks like a professional GitHub project page.  

Do you want me to do that next?






