# RepurposeAI - Adobe Express Add-on

Transform articles and blog posts into engaging carousel slides with AI-powered content extraction and brand-compliant design.

## Features

- **URL Content Extraction**: Paste any article URL and extract key information automatically
- **AI-Powered Generation**: Uses Google Gemini to analyze content and create optimized carousel slides
- **Brand Compliance**: Store and apply brand settings (colors, fonts, logos) consistently
- **Multiple Templates**: Choose from blog summary, how-to guide, case study, or thought leadership styles
- **Tone Control**: Adjust content tone (professional, casual, educational, inspirational)
- **Slide Editing**: Refine individual slides with AI assistance
- **Adobe Express Integration**: Export directly to Adobe Express for final design touches

## Project Structure

```
adobe_hackathon/
├── addon/                    # Adobe Express Add-on (React + Tailwind)
│   ├── src/
│   │   ├── components/       # UI components
│   │   ├── context/          # React context providers
│   │   ├── services/         # API clients
│   │   └── ...
│   ├── manifest.json         # Adobe add-on manifest
│   └── package.json
│
├── backend/                  # Python FastAPI Server
│   ├── app/
│   │   ├── routes/           # API endpoints
│   │   ├── services/         # Business logic
│   │   ├── chains/           # LangChain chains
│   │   ├── prompts/          # LLM prompts
│   │   ├── models/           # Pydantic models
│   │   └── database/         # SQLAlchemy models
│   └── requirements.txt
│
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file with your configuration:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   DATABASE_URL=sqlite+aiosqlite:///./repurpose.db
   HOST=0.0.0.0
   PORT=8000
   DEBUG=true
   CORS_ORIGINS=http://localhost:5173,https://express.adobe.com
   UPLOAD_DIR=./uploads
   MAX_UPLOAD_SIZE=5242880
   ```

5. Run the server:
   ```bash
   python -m app.main
   ```

   Or with uvicorn:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

### Add-on Setup

1. Navigate to the addon directory:
   ```bash
   cd addon
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. The add-on will be available at `http://localhost:5173`

### Adobe Express Integration

To test the add-on in Adobe Express:

1. Go to [Adobe Express Developer Console](https://developer.adobe.com/express/add-ons/)
2. Create a new add-on project
3. Upload the `manifest.json` and built assets from `addon/dist/`
4. Load the add-on in Adobe Express

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `GET /api/health` | GET | Health check |
| `GET /api/brand` | GET | Get user's brand |
| `POST /api/brand` | POST | Create brand (onboarding) |
| `PUT /api/brand` | PUT | Update brand |
| `POST /api/brand/logo` | POST | Upload logo |
| `POST /api/brand/import` | POST | Import from Adobe Brand Kit |
| `POST /api/extract` | POST | Extract content from URL |
| `POST /api/generate` | POST | Generate carousel slides |
| `POST /api/refine` | POST | Refine slide content |

## Technology Stack

### Frontend
- React 18
- Tailwind CSS
- Lucide React (icons)
- Vite (build tool)

### Backend
- Python 3.11+
- FastAPI
- LangChain
- Google Gemini API
- SQLAlchemy
- BeautifulSoup4 (web scraping)

## Workflow

1. **Onboarding**: First-time users set up their brand (theme, colors, fonts, logo)
2. **Input**: User pastes article URL
3. **Extraction**: Backend scrapes and analyzes content using Gemini
4. **Generation**: User selects template, tone, and slide count
5. **Preview**: Generated carousel is displayed with brand styling
6. **Editing**: User can edit individual slides or use AI to refine
7. **Export**: Final carousel is exported to Adobe Express

## License

MIT License - Built for Adobe Express Hackathon 2026

