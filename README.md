# 🧙‍♂️ CodeSage AI - AI-Powered Code Review Assistant

CodeSage AI is an intelligent code review assistant powered by Google Gemini and OpenAI GPT-4 that helps you identify bugs, security issues, performance problems, and best practice violations in your code.

![CodeSage](https://img.shields.io/badge/AI-Powered-blue)
![React](https://img.shields.io/badge/React-18.2-61dafb)
![Gemini](https://img.shields.io/badge/Google-Gemini-blue)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-green)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- 🔍 **Intelligent Code Analysis** - AI analyzes your code for potential issues
- 🐛 **Bug Detection** - Identifies bugs and runtime errors
- 🔒 **Security Scanning** - Highlights security vulnerabilities
- ⚡ **Performance Review** - Suggests performance improvements
- ✨ **Best Practices** - Ensures code follows industry standards
- 📊 **Quality Score** - Get a comprehensive code quality score (0-100)
- 🎨 **Syntax Highlighting** - Beautiful code display with syntax highlighting
- 🌈 **Multiple Languages** - Supports JavaScript, TypeScript, Python, Java, C#, Go, Rust, and more
- 🤖 **Google Gemini & OpenAI GPT-4** - Choose between Gemini and GPT-4 Turbo (with automatic fallback)

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- API key from [Google AI Studio](https://aistudio.google.com/app/apikey) (Gemini) or [OpenAI](https://platform.openai.com/api-keys)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd ai-code-review
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up your API key(s):**
   
   Copy the example environment file:
   ```bash
   copy .env.example .env
   ```
   
   Edit `.env` and add your Gemini and/or OpenAI API key(s):
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   VITE_AI_PROVIDER=gemini # or openai or groq
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   The app will automatically open at `http://localhost:3000`

## 📖 Usage

1. **Select Language**: Choose your code's programming language from the dropdown
2. **Paste Code**: Enter or paste your code into the text area
3. **Review**: Click "Review Code" to analyze
4. **View Results**: Get detailed feedback including:
   - Overall quality score
   - Categorized issues (bugs, security, performance, etc.)
   - Specific suggestions for each issue
   - General recommendations
   - Improved code examples (when applicable)
   - **Language Mismatch Detection**: If the code you paste does not match the selected language, the review will warn you and suggest correcting the language selection.

### Supported Languages

- JavaScript
- TypeScript
- Python
- Java
- C#
- C++
- Go
- Rust
- PHP
- Ruby
- Swift
- Kotlin

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2
- **Build Tool**: Vite
- **Backend**: Express.js (API proxy)
- **AI API**: Google Gemini (default, with fallback) & OpenAI GPT-4 Turbo
- **HTTP Client**: Axios
- **Syntax Highlighting**: react-syntax-highlighter with Prism
- **Styling**: Custom CSS with CSS variables

## 📁 Project Structure

```
ai-code-review/
├── src/
│   ├── App.jsx           # Main application component
│   ├── CodeInput.jsx     # Code input form with language selector
│   ├── ReviewResults.jsx # Display AI feedback and results
│   ├── api.js            # API integration (Gemini/OpenAI/Groq)
│   ├── main.jsx          # React entry point
│   └── App.css           # Comprehensive styling
├── public/               # Static assets
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── package.json          # Dependencies and scripts
├── .env.example          # Environment variables template
└── README.md             # Documentation
```

## 🎨 Features Deep Dive

### Quality Score
- **80-100**: Excellent code quality
- **60-79**: Good code with minor issues
- **40-59**: Needs improvement
- **0-39**: Poor quality, requires significant work

### Issue Categories
- **🐛 Bugs**: Potential errors and runtime issues
- **🔒 Security**: Vulnerabilities and security risks
- **⚡ Performance**: Optimization opportunities
- **✨ Best Practices**: Code quality and standards
- **🔧 Maintainability**: Code structure and readability
- **🎨 Style**: Formatting and conventions

### Severity Levels
- 🔴 **Critical**: Must fix immediately
- 🟠 **High**: Should fix soon
- 🟡 **Medium**: Important but not urgent
- 🟢 **Low**: Nice to have
- ℹ️ **Info**: Educational feedback

## 🔑 Getting Your OpenAI API Key

1. Visit [platform.openai.com](https://platform.openai.com/api-keys)
2. Sign up or log in
3. Create a new API key
4. Copy and paste into `.env`

## 🚧 Available Scripts

- `npm start` - Start both backend and frontend
- `npm run dev` - Start frontend only (port 3000)
- `npm run server` - Start backend only (port 3001)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤖 AI Provider & Fallback Logic

- By default, the app uses Google Gemini for code review.
- If Gemini is overloaded or unavailable, it will automatically retry and then fall back to an alternative Gemini model.
- You can switch to OpenAI or Groq by changing `VITE_AI_PROVIDER` in your `.env` file.

## 🔒 Security Notes

- Never commit your `.env` file to version control
- Keep your API keys confidential
- The `.gitignore` file is configured to exclude `.env` files
- API keys are only used client-side for direct API calls

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- [Google](https://aistudio.google.com/) for Gemini
- [OpenAI](https://openai.com/) for GPT-4
- [React](https://react.dev/) team for the amazing framework
- [Prism](https://prismjs.com/) for syntax highlighting

## 📧 Support

If you encounter any issues or have questions:
1. Check the `.env` configuration
2. Verify your API key is valid
3. Ensure you have internet connectivity
4. Check the browser console for errors

## 🎯 Future Enhancements

- [ ] Support for code diff reviews
- [ ] Multi-file analysis
- [ ] Integration with Git repositories
- [ ] Custom rule configurations
- [ ] Export reports (PDF, Markdown)
- [ ] Code comparison before/after
- [ ] Real-time collaboration
- [ ] CI/CD integration

---

**Built with ❤️ using React and AI (Gemini & GPT-4)**

Happy Coding! 🚀
