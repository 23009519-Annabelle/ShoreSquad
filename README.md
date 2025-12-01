# 🌊 ShoreSquad

**Rally your crew, track weather, and hit the next beach cleanup with our dope map app!**

---

## 📋 Project Overview

ShoreSquad is a modern, interactive web application designed to mobilize young people to clean beaches while making environmental action fun, accessible, and community-driven. The platform combines interactive features, real-time weather tracking, and social capabilities to make beach cleanup planning seamless.

### One-Line Pitch
Rally your crew, track weather, and hit the next beach cleanup with our dope map app!

### Core Value Proposition
ShoreSquad creates value by mobilizing young people to clean beaches using weather and maps for easy planning and social features to make eco-action fun and connected.

---

## 🎨 Design Strategy

### Color Palette
- **Primary Ocean Blue** (`#0066CC`) - Trust, water, reliability
- **Secondary Teal** (`#00C4A4`) - Growth, eco-action, sustainability
- **Accent Coral** (`#FF6B5B`) - Energy, community, calls-to-action
- **Dark Gray** (`#2C3E50`) - Professional text, readability
- **Light Background** (`#F8F9FA`) - Clean, fresh aesthetic

### Target Audience
Young, eco-conscious, action-oriented beachgoers (Gen Z & Millennials)

### Brand Tone
Energetic, inclusive, authentic, fun, community-focused

---

## 🚀 Key Features

### 1. **Mobile-First Responsive Design**
- Hamburger navigation for mobile
- Fluid layouts that adapt to all screen sizes
- Touch-friendly button sizes

### 2. **Crew Management**
- Add crew members with name and email
- Local storage persistence (data saved in browser)
- Remove crew members easily
- Display crew join dates

### 3. **Weather Integration**
- Real-time NEA Singapore 24-hour forecast
- CORS proxy for API access
- Beautiful weather emoji display
- Auto-refresh every 30 minutes

### 4. **Accessibility Features**
- WCAG 2.1 AA compliance
- High contrast colors
- Keyboard navigation support
- ARIA labels and semantic HTML
- Screen reader friendly

### 5. **Performance Optimizations**
- Google Fonts preconnect
- Smooth scrolling
- Efficient CSS animations
- Minimal JavaScript dependencies

---

## 📁 Project Structure

```
ShoreSquad/
├── index.html              # HTML5 boilerplate with semantic markup
├── css/
│   └── styles.css          # Complete responsive styling
├── js/
│   └── app.js              # Interactive features and API integration
├── .vscode/
│   └── settings.json       # Live Server configuration
├── .gitignore              # Git ignore patterns
└── README.md               # This file
```

---

## 🛠 Installation & Setup

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- VS Code with Live Server extension (optional but recommended)

### Quick Start

1. **Navigate to project**
   ```powershell
   cd c:\C240\dev-c240\ShoreSquad
   ```

2. **Open with Live Server**
   - Right-click `index.html` → "Open with Live Server"
   - Or use command: `python -m http.server 5500`

3. **Access the site**
   - Open `http://localhost:5500` in your browser

---

## 💻 Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Responsive design, flexbox, grid
- **JavaScript (Vanilla)** - No frameworks, lightweight
- **APIs**: NEA Singapore Weather Forecast (with CORS proxy)
- **Storage**: Browser localStorage for crew data

---

## ♿ Accessibility

- ✅ WCAG 2.1 AA compliance
- ✅ Keyboard navigation (Tab, Enter, Escape)
- ✅ High contrast color ratios
- ✅ ARIA labels and semantic HTML
- ✅ Focus indicators for all interactive elements
- ✅ Reduced motion support

### Keyboard Shortcuts
- `Tab` - Navigate through elements
- `Shift + Tab` - Navigate backwards
- `Enter` - Activate buttons
- `Escape` - Close mobile menu

---

## 📱 Responsive Breakpoints

| Device | Breakpoint | Optimization |
|--------|-----------|-------------|
| Mobile | ≤ 480px | Single column, large buttons |
| Tablet | 481px - 768px | Two columns, touch-friendly |
| Desktop | ≥ 769px | Multi-column, hover effects |

---

## 🌤️ Weather API Integration

### Data Source
- **NEA Singapore 24-hour Weather Forecast**
- API: `https://api.data.gov.sg/v1/environment/24-hour-weather-forecast`
- CORS Proxy: `https://corsproxy.io/?`

### Features
- Extracts Pasir Ris forecast (case-insensitive)
- Falls back to first area if not found
- Auto-refresh every 30 minutes
- Error handling with retry button

---

## 👥 Crew Management

### How It Works
1. Enter crew member name and email
2. Click "Add to Crew" button
3. Member is saved to browser's localStorage
4. Data persists across page refreshes
5. Remove members with the "Remove" button

### Data Storage
- Uses browser's localStorage API
- No server required
- Data remains local to the device
- Clear browser data to reset crews

---

## 🚀 Performance Metrics

### Optimization Techniques
- Google Fonts preconnect
- Minimal external dependencies
- Efficient CSS animations
- Optimized JavaScript
- Responsive images

### Target Metrics
- Fast First Contentful Paint
- Smooth 60fps animations
- Instant crew management
- Quick weather loading

---

## 📝 Git Workflow

### Initial Setup
```powershell
git init
git config user.name "Your Name"
git config user.email "your@email.com"
```

### Making Changes
```powershell
git add .
git commit -m "feat: add new feature"
git push origin main
```

### Commit Message Convention
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Code style changes
- `refactor:` Code restructuring

---

## 🔐 Security Considerations

- XSS Prevention - HTML escaping for user input
- Email validation - Client-side validation
- No sensitive data in localStorage
- CORS proxy for API calls
- Input sanitization

---

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🎯 Features Roadmap

### Phase 2 (Planned)
- Interactive map integration
- Beach location discovery
- Event creation and scheduling
- Photo upload for progress tracking
- Social sharing features
- Leaderboards and achievements

### Phase 3 (Future)
- Push notifications
- User profiles
- Advanced analytics
- Mobile app (React Native/Flutter)
- Backend API for team sync

---

## 📞 Support & Contact

- **Issues**: Report bugs and feature requests
- **Email**: dev@shoresquad.local
- **Website**: [ShoreSquad](https://shoresquad.local)

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit with descriptive messages
5. Push and create a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🌍 Environmental Impact

ShoreSquad is committed to:
- 🌊 Protecting our oceans and marine life
- 🏖️ Keeping beaches clean and safe
- ♻️ Promoting sustainable practices
- 👥 Building eco-conscious communities
- 🌱 Creating lasting environmental change

**Every beach cleanup matters. Every crew member makes a difference.**

---

## 🎉 Getting Started

Ready to rally your crew and clean beaches? Start by:

1. **Add crew members** - Build your cleanup team
2. **Check the weather** - Plan for perfect conditions
3. **Share the link** - Get your friends involved
4. **Make an impact** - Clean a beach with your squad

---

**Rally your crew. Clean our beaches. Change our world.** 🌊

*Last updated: December 1, 2025*
