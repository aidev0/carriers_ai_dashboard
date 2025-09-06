# Carriers AI Dashboard 🚛

A modern Next.js dashboard for viewing and managing carrier call data with real-time API integration.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Heroku-purple)](https://carriers-ai-dash-521557a70fb3.herokuapp.com/)
[![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC)](https://tailwindcss.com/)

## 🌟 Features

- **📊 Interactive Dashboard** - View carrier call data in beautiful cards
- **🔍 Detailed Call View** - Click any card to see complete call information
- **📱 Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **🎨 Modern UI** - Clean interface with Tailwind CSS styling
- **⚡ Real-time Data** - Fetches live data from carriers API
- **🔄 Auto Refresh** - Manual refresh functionality for latest data
- **📈 Statistics Overview** - Quick metrics on calls, sentiment, and status
- **🛡️ Error Handling** - Graceful fallbacks with sample data

## 🚀 Live Demo

Visit the live application: **[carriers-ai-dash-521557a70fb3.herokuapp.com](https://carriers-ai-dash-521557a70fb3.herokuapp.com/)**

## 📱 Screenshots

### Dashboard View
- Interactive cards displaying call summaries
- Color-coded sentiment indicators (Positive, Negative, Neutral)
- Load status badges (Negotiation, Completed, etc.)
- Quick statistics overview

### Call Details Modal
- Complete call information including run ID, document ID
- Full conversation summary
- Timestamps and metadata
- Professional modal design with keyboard shortcuts

## 🛠️ Tech Stack

- **Framework:** [Next.js 15.5.2](https://nextjs.org/) with App Router
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Deployment:** [Heroku](https://heroku.com/)
- **API Integration:** RESTful API with custom headers

## 🏗️ Project Structure

```
src/
├── app/
│   ├── api/carriers/route.ts    # API endpoint handler
│   ├── globals.css              # Global styles with Tailwind
│   ├── layout.tsx               # Root layout component
│   └── page.tsx                 # Main dashboard page
├── components/
│   ├── CarrierCard.tsx          # Individual call data cards
│   └── CallDetailsModal.tsx     # Detailed call view modal
└── lib/
    ├── api.ts                   # API service functions
    └── types.ts                 # TypeScript interfaces
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/carriers_ai_dashboard.git
   cd carriers_ai_dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   CARRIERS_URL=your_carriers_api_url_here
   API_KEY=your_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🌐 Deployment

### Heroku Deployment

This project is configured for easy Heroku deployment:

1. **Install Heroku CLI**
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   
   # Or download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku app**
   ```bash
   heroku create your-app-name
   ```

4. **Set environment variables**
   ```bash
   heroku config:set CARRIERS_URL=your_api_url
   heroku config:set API_KEY=your_api_key
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `CARRIERS_URL` | The base URL for the carriers API | Yes |
| `API_KEY` | API key for authentication (sent as X-API-KEY header) | Yes |

## 📊 API Integration

The dashboard integrates with a carriers API that should return data in the following format:

```json
{
  "_id": "document_id",
  "run_id": "uuid-string",
  "sentiment": "Positive|Negative|Neutral",
  "summary": "Call summary text...",
  "loads_discussed": "LOAD-XXX",
  "loads_status": "Negotiation|Completed|Cancelled",
  "created_at": {
    "$date": "2025-09-05T19:07:46.944Z"
  }
}
```

### API Headers
The application sends the following headers:
- `Content-Type: application/json`
- `X-API-KEY: [your_api_key]`

## 🎨 UI/UX Features

- **Color-coded Sentiments:**
  - 🟢 Positive (Green)
  - 🔴 Negative (Red)  
  - ⚫ Neutral (Gray)

- **Status Indicators:**
  - 🟡 Negotiation (Yellow)
  - 🟢 Completed (Green)
  - 🔴 Cancelled (Red)

- **Interactive Elements:**
  - Hover effects on cards
  - Modal with escape key support
  - Loading states and error handling
  - Responsive grid layout

## 🛡️ Error Handling

The application includes robust error handling:

- **API Connection Issues:** Shows warning banner with fallback to sample data
- **Date Parsing Errors:** Gracefully handles invalid dates
- **Network Timeouts:** User-friendly error messages
- **Missing Data:** Safe defaults and null checks

## 📈 Performance

- **Static Generation:** Pre-rendered pages for fast loading
- **Code Splitting:** Automatic code splitting with Next.js
- **Optimized Images:** Next.js automatic image optimization
- **CSS Optimization:** Tailwind CSS purging for minimal bundle size

## 🔮 Future Enhancements

- [ ] Real-time updates with WebSocket integration
- [ ] Advanced filtering and search functionality
- [ ] Export data to CSV/PDF
- [ ] Call analytics and reporting
- [ ] Dark mode support
- [ ] Pagination for large datasets
- [ ] Integration with more carrier APIs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Code Quality

- **TypeScript** for type safety
- **ESLint** for code linting
- **Prettier** formatting (recommended)
- **Tailwind CSS** for consistent styling

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-username/carriers_ai_dashboard/issues) page
2. Create a new issue with detailed information
3. Contact the development team

---

**Built with ❤️ using Next.js and deployed on Heroku**

🚀 *Generated with [Claude Code](https://claude.ai/code)*