
# cf_ai_career_coach

🌐 **Live Demo**: https://35cdef71.cf-ai-career-coach.pages.dev

---


An AI-powered career coaching chatbot built on Cloudflare infrastructure that provides personalized career advice, interview preparation, and professional development guidance.

## 🎯 Features

- **AI-Powered Conversations**: Uses Llama 3.3 via Cloudflare Workers AI
- **Persistent Memory**: Maintains conversation context using Cloudflare KV
- **Real-time Chat Interface**: Clean, responsive UI built with Cloudflare Pages
- **Session Management**: Tracks user conversations across sessions
- **Career-Focused**: Specialized prompts for job search, interviews, and career growth

## 🏗️ Architecture

### Components

1. **Frontend** (Cloudflare Pages)
   - React-based chat interface
   - Session management
   - Message history display

2. **Backend** (Cloudflare Workers)
   - API endpoint for chat interactions
   - LLM integration with Workers AI
   - CORS handling

3. **State Management** (Cloudflare KV)
   - Conversation history storage
   - Session persistence
   - User context retention

4. **AI Model** (Cloudflare Workers AI)
   - Llama 3.3 (70B) for intelligent responses
   - Streaming support for real-time responses

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Cloudflare account (free tier works)
- Wrangler CLI installed: `npm install -g wrangler`

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd cf_ai_career_coach
```

2. **Install dependencies**
```bash
npm install
```

3. **Authenticate with Cloudflare**
```bash
wrangler login
```

4. **Create KV namespace**
```bash
wrangler kv:namespace create "CHAT_HISTORY"
```
Copy the ID from the output and update `wrangler.toml`:
```toml
[[kv_namespaces]]
binding = "CHAT_HISTORY"
id = "your-kv-namespace-id"
```

5. **Deploy the Worker**
```bash
wrangler deploy
```

6. **Note your Worker URL**
The deployment will output a URL like: `https://cf-ai-career-coach.your-subdomain.workers.dev`

7. **Update the Frontend**
Edit `frontend/index.html` and replace `YOUR_WORKER_URL` with your actual Worker URL:
```javascript
const API_URL = 'https://cf-ai-career-coach.your-subdomain.workers.dev';
```

8. **Deploy the Frontend**
```bash
wrangler pages deploy frontend --project-name=cf-ai-career-coach
```

## 💻 Local Development

### Run Worker Locally
```bash
wrangler dev
```

### Test the API
```bash
curl -X POST http://localhost:8787/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "How do I prepare for a technical interview?",
    "sessionId": "test-session"
  }'
```

### Serve Frontend Locally
```bash
cd frontend
python -m http.server 8000
# Or use any local server
# Visit http://localhost:8000
```

## 📁 Project Structure

```
cf_ai_career_coach/
├── src/
│   └── index.js           # Worker code (API + AI integration)
├── frontend/
│   └── index.html         # Chat interface
├── wrangler.toml          # Cloudflare configuration
├── package.json           # Dependencies
├── README.md              # This file
└── PROMPTS.md             # AI prompts used in development
```

## 🔧 Configuration

### wrangler.toml
Key configuration options:
- `name`: Worker name
- `main`: Entry point file
- `compatibility_date`: Runtime version
- `kv_namespaces`: KV storage binding
- `ai`: Workers AI binding

### Environment Variables
No API keys required! Cloudflare Workers AI is automatically available.

## 🎨 Usage

1. Open the deployed Pages URL
2. Start chatting with the AI career coach
3. Ask questions like:
   - "How do I prepare for a software engineering interview?"
   - "What should I put on my resume?"
   - "How do I negotiate salary?"
   - "Tips for behavioral interviews?"
4. Your conversation is automatically saved and continues across sessions

## 🧠 How It Works

### Chat Flow
1. User sends message through frontend
2. Frontend calls Worker API with message + sessionId
3. Worker retrieves conversation history from KV
4. Worker sends full context to Llama 3.3
5. AI generates response with career coaching context
6. Worker saves updated history to KV
7. Response streams back to user

### Memory Management
- Each session gets a unique ID (generated client-side)
- Last 10 messages stored in KV for context
- Sessions persist for 24 hours (configurable)
- Context window optimized to stay within token limits

## 🔐 Security Notes

- CORS configured for production domains
- No authentication required (add if needed)
- Rate limiting recommended for production
- KV data is private to your account

## 🚀 Deployment Checklist

- [ ] Cloudflare account created
- [ ] Wrangler CLI installed and authenticated
- [ ] KV namespace created and configured
- [ ] Worker deployed successfully
- [ ] Worker URL copied to frontend
- [ ] Frontend deployed to Pages
- [ ] Tested end-to-end functionality

## 📊 Performance

- **Latency**: ~2-3 seconds for AI response
- **Scalability**: Automatic with Cloudflare's global network
- **Cost**: Free tier covers ~100K requests/day

## 🛠️ Troubleshooting

**Worker not deploying?**
- Check wrangler.toml syntax
- Ensure you're logged in: `wrangler login`
- Verify KV namespace ID is correct

**AI not responding?**
- Confirm Workers AI is enabled in your account
- Check Worker logs: `wrangler tail`

**CORS errors?**
- Update CORS origins in worker code
- Ensure frontend URL matches allowed origins

**Memory not persisting?**
- Verify KV binding name matches code
- Check session ID is being passed correctly
- Use `wrangler kv:key list` to verify storage

## 📝 Future Enhancements

- Add user authentication
- Implement resume upload and analysis
- Add voice input/output
- Multi-language support
- Interview simulation mode
- Job posting analysis
- Career path recommendations

## 🤝 Contributing

This is a job application project, but feedback is welcome!

## 📄 License

MIT License - Feel free to use for your own projects

## 👤 Author

Created as part of Cloudflare job application assignment

---

**Note**: This application demonstrates proficiency with:
- Cloudflare Workers & Pages
- Workers AI (LLM integration)
- Cloudflare KV (state management)
- Modern web development
- API design
- Production deployment