# Prompt Optimizer - Frontend

A modern, minimal web interface for the Prompt Optimizer API. Built with vanilla HTML, CSS, and JavaScript featuring a stunning dark mode design with glassmorphism effects.

## 🎨 Features

- **Modern Dark UI**: Sleek glassmorphism design with animated gradients
- **Real-time Metrics**: Animated token count and savings display
- **4 Optimization Modes**: Fast, Balanced, Vendor, and Deep
- **Multi-Vendor Support**: Optimize for OpenAI, Anthropic, Gemini, or Bedrock
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **Live API Status**: Real-time health check indicator
- **Copy to Clipboard**: One-click copy of optimized prompts
- **Keyboard Shortcuts**: Productivity-focused interactions

## 🚀 Quick Start

### Prerequisites

Make sure the backend server is running:

```bash
cd ../backend
python3 main.py
```

The API should be available at `http://localhost:8000`

### Running the Frontend

Simply open `index.html` in your web browser:

```bash
# Option 1: Direct open
open index.html  # macOS
start index.html  # Windows
xdg-open index.html  # Linux

# Option 2: Use a local server (recommended)
python3 -m http.server 3000
# Then visit: http://localhost:3000
```

## 📱 Usage

1. **Enter Your Prompt**: Paste or type your prompt in the input area
2. **Select Mode**: Choose an optimization mode (Fast, Balanced, Vendor, or Deep)
3. **Choose Vendor** (Optional): Select target LLM if using vendor-specific mode
4. **Optimize**: Click the "Optimize Prompt" button
5. **View Results**: See token savings, optimized text, and applied steps
6. **Copy**: Use the copy button to grab the optimized prompt

## ⌨️ Keyboard Shortcuts

- **Enter**: Optimize the current prompt (Shift+Enter for new line)
- **Ctrl/Cmd + K**: Load a random sample prompt
- **Ctrl/Cmd + C**: Copy (when optimized output is focused)

## 🎯 Optimization Modes

### ⚡ Fast (20-40% savings)
- Structural optimization only
- Instant results
- 100% safe

### ⚖️ Balanced (40-60% savings)  
**Recommended for most use cases**
- Structural + Semantic optimization
- Fast processing
- Excellent savings

### 🎯 Vendor (30-50% savings)
- LLM vendor-specific formatting
- Optimized for target platform
- Format-only changes

### 🔬 Deep (50-70% savings)
- Maximum compression
- All optimization agents
- Optional LLM-assisted compression

## 🎨 Design Features

- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Animated Gradients**: Floating, pulsing background gradients
- **Smooth Transitions**: Polished micro-interactions
- **Dark Mode**: Easy on the eyes for extended use
- **Gradient Text**: Eye-catching headings and metrics
- **Responsive**: Adapts to all screen sizes

## 📊 Metrics Display

The interface shows:
- **Tokens Before**: Original prompt token count
- **Tokens After**: Optimized prompt token count
- **Savings**: Percentage of tokens saved
- **Steps Applied**: Which optimization agents ran
- **Warnings**: Any issues during optimization

## 🔌 API Integration

The frontend connects to the backend API at `http://localhost:8000`:

- **POST /api/optimize**: Main optimization endpoint
- **GET /api/health**: Health check (polled every 30s)

### API Request Format

```javascript
{
  "prompt": "Your prompt text here...",
  "mode": "balanced",  // fast | balanced | vendor_opt | deep
  "vendor": "openai"   // Optional: openai | anthropic | gemini | bedrock
}
```

### API Response Format

```javascript
{
  "compressed": "Optimized prompt text",
  "tokens_before": 50,
  "tokens_after": 25,
  "savings_pct": 50.0,
  "steps": ["structural", "semantic"],
  "warnings": []
}
```

## 🛠️ Customization

### Change API URL

Edit `script.js`:

```javascript
const API_BASE_URL = 'http://your-api-url:8000';
```

### Modify Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary: #8B5CF6;      /* Purple */
    --secondary: #EC4899;    /* Pink */
    --accent: #10B981;       /* Green */
    /* ... more variables */
}
```

### Add Sample Prompts

Edit the `samplePrompts` array in `script.js`:

```javascript
const samplePrompts = [
    "Your custom prompt 1",
    "Your custom prompt 2",
    // ...
];
```

## 📁 File Structure

```
frontend/
├── index.html       # Main HTML structure
├── styles.css       # Styling and animations
├── script.js        # API integration and interactivity
└── README.md        # This file
```

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## 🐛 Troubleshooting

### API Connection Issues

If you see "API is offline" (red indicator):

1. Make sure the backend server is running
2. Check the API URL in `script.js`
3. Verify CORS is enabled in backend (should be by default)
4. Check browser console for errors

### CORS Errors

The backend needs to allow your frontend origin. Update `backend/config.py`:

```python
cors_origins = ["http://localhost:3000", "file://"]
```

### No Results Showing

1. Open browser developer console (F12)
2. Check for JavaScript errors
3. Verify API response in Network tab
4. Ensure prompt is not empty

## 💡 Tips

- Use **Balanced mode** for best results in most cases
- **Vendor mode** works great when targeting a specific LLM
- The interface saves your optimization count in localStorage
- Sample prompts are great for testing different modes

## 🎯 Future Enhancements

- [ ] Batch optimization (multiple prompts at once)
- [ ] History/favorites
- [ ] Export results (JSON, CSV)
- [ ] Side-by-side comparison view
- [ ] Custom optimization rules
- [ ] Dark/Light theme toggle
- [ ] Cost calculator per vendor
- [ ] Analytics dashboard

## 📄 License

MIT License - See ../backend/LICENSE for details

---

**Built with**: HTML5, CSS3, Vanilla JavaScript  
**Design**: Dark mode with glassmorphism  
**Font**: Inter (Google Fonts)
