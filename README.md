# 🚀 AI Career Navigator

An intelligent web application that helps users map their current skills to future career paths and generates personalized step-by-step learning roadmaps using AI.

## 🌟 Features

### Core Functionality
- **Smart Skill Assessment**: Input and visualize your current technical and soft skills
- **Interest Mapping**: Select from various career domains and interests
- **AI-Powered Career Generation**: Uses OpenAI GPT to generate 3-5 personalized career paths
- **Detailed Learning Roadmaps**: Step-by-step learning phases with timelines and resources
- **Market Demand Analysis**: Real-time career market demand ratings (1-5 stars)
- **Skill Match Scoring**: Visual indicators showing how well your skills match each career
- **Export Capabilities**: Save results to localStorage and export as PDF

### Design & UX
- **Cyberpunk Theme**: Dark mode with glassmorphism effects and neon accents
- **Responsive Design**: Mobile-first approach with smooth animations
- **Interactive Elements**: Hover effects, transitions, and engaging micro-interactions
- **Modern Typography**: Clean fonts (Inter & JetBrains Mono) for readability

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Tailwind CSS (CDN) + Custom CSS
- **AI Integration**: OpenAI GPT-3.5-turbo API
- **PDF Export**: jsPDF library
- **Storage**: Browser localStorage
- **Hosting**: GitHub Pages (static hosting)

## 📋 Prerequisites

Before using the application, you'll need:
1. An OpenAI API key ([Get it here](https://platform.openai.com/api-keys))
2. A modern web browser with JavaScript enabled
3. Internet connection for AI API calls

## 🚀 Getting Started

### 1. Clone or Download
```bash
git clone https://github.com/yourusername/AI-Career-Navigator.git
cd AI-Career-Navigator
```

### 2. Local Development
Since this is a static website, you can either:

**Option A: Open directly in browser**
```bash
# Simply open index.html in your browser
open index.html  # macOS
start index.html # Windows
```

**Option B: Use a local server (recommended)**
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using Live Server extension in VS Code
```

### 3. GitHub Pages Deployment

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit: AI Career Navigator"
   git push origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository → Settings → Pages
   - Source: Deploy from a branch
   - Branch: main / (root)
   - Save

3. **Access your app**:
   - Your app will be available at: `https://yourusername.github.io/AI-Career-Navigator/`

## 💡 How to Use

### Step 1: Landing Page
- Visit the application homepage
- Click "Map My Career Path" to begin

### Step 2: Input Your Profile
- **Add Skills**: Type skills and press Enter (e.g., "JavaScript", "Python", "Graphic Design")
- **Select Interests**: Choose from Technology, Design, Business, Healthcare, etc.
- **Career Goals**: (Optional) Describe your ideal career or work environment
- **API Key**: Enter your OpenAI API key securely

### Step 3: AI Analysis
- Click "Generate Career Paths"
- Watch as AI analyzes your profile (takes 10-30 seconds)

### Step 4: Explore Results
- Review 3-5 personalized career suggestions
- Each career path includes:
  - Job title and description
  - Market demand rating (1-5 stars)
  - Salary range estimates
  - Skill match percentage
  - Detailed learning roadmap with phases
  - Required skills breakdown
  - Resources and tips

### Step 5: Save & Export
- **Save Results**: Store in browser for later viewing
- **Export PDF**: Download a formatted career roadmap
- **New Analysis**: Start over with different inputs

## 📁 Project Structure

```
AI-Career-Navigator/
├── index.html          # Main HTML file with complete UI
├── styles-fixed.css    # Custom CSS with cyberpunk theme
├── app.js             # JavaScript application logic
├── README.md          # This file
└── .git/              # Git repository
```

## 🎨 Design System

### Color Palette
- **Primary**: Purple (#8b5cf6) and Blue (#3b82f6) gradients
- **Background**: Dark navy (#0f0f23)
- **Glass Cards**: Semi-transparent white overlays
- **Accents**: Neon purple, blue, and teal

### Key Components
- **Glass Cards**: Translucent containers with backdrop blur
- **Neon Buttons**: Gradient buttons with glow effects
- **Skill Tags**: Pill-shaped removable tags
- **Career Cards**: Expandable result containers
- **Progress Steps**: Timeline-style learning phases

## 🔧 Customization

### Adding New Interest Categories
Edit the HTML in `index.html`:
```html
<div class="interest-option" data-interest="NewCategory">
    <span class="text-sm">🎯 New Category</span>
</div>
```

### Modifying AI Prompts
Update the `buildPrompt()` method in `app.js`:
```javascript
buildPrompt() {
    return `Your custom prompt here...`;
}
```

### Styling Changes
Edit `styles-fixed.css` for visual modifications:
```css
.glass-card {
    /* Your custom styles */
}
```

## 🔒 Privacy & Security

- **API Key**: Stored locally, never sent to external servers
- **User Data**: Saved in browser localStorage only
- **No Tracking**: No analytics or tracking implemented
- **Open Source**: Full transparency with source code

## 🌐 Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support (with webkit prefixes)
- **Edge**: Full support
- **Mobile**: Responsive design for all devices

## 📊 Example Career Path Output

```json
{
  "title": "Full Stack Developer",
  "description": "Build end-to-end web applications",
  "marketDemand": 5,
  "timeline": "18 months",
  "salaryRange": "$70,000 - $120,000",
  "skillMatch": "high",
  "learningPath": [
    {
      "phase": "Foundation",
      "duration": "3 months",
      "skills": ["HTML", "CSS", "JavaScript"],
      "description": "Master web fundamentals"
    }
  ]
}
```

## 🚨 Troubleshooting

### Common Issues

**API Key Problems**:
- Ensure your OpenAI API key is valid and has credits
- Check for typos in the API key
- Verify API key permissions

**Loading Issues**:
- Check internet connection
- Ensure JavaScript is enabled
- Try refreshing the page

**PDF Export Fails**:
- Check if jsPDF library loaded correctly
- Try disabling browser extensions
- Use a different browser

### Error Messages
- **"Failed to generate career paths"**: API key or network issue
- **"Please add at least one skill"**: Add skills before submitting
- **"PDF export is not available"**: jsPDF library loading issue

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Test thoroughly
5. Commit: `git commit -m "Add new feature"`
6. Push: `git push origin feature-name`
7. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **OpenAI** for providing the GPT API
- **Tailwind CSS** for the utility-first CSS framework
- **jsPDF** for client-side PDF generation
- **Google Fonts** for typography (Inter & JetBrains Mono)

## 📧 Contact

For questions, suggestions, or support:
- Create an issue on GitHub
- Email: [your-email@example.com]

---

**Built with ❤️ for career explorers worldwide**