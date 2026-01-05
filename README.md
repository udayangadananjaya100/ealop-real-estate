# 🏢 Ealop Real Estate Platform

> **Full-stack commercial real estate platform for Sri Lanka**  
> Web App • Mobile App • Admin Dashboard • REST API

![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20Mobile%20%7C%20Admin-blue)
![Status](https://img.shields.io/badge/Status-Production%20Ready-success)
![Tests](https://img.shields.io/badge/Tests-24%20Passing-brightgreen)

---

## 🎯 Overview

Ealop Real Estate is a complete commercial property platform featuring:

- 🌐 **Web Application** - Next.js with glassmorphism UI
- 📱 **Mobile App** - React Native (iOS/Android/Web)
- 👨‍💼 **Admin Dashboard** - Property & inquiry management
- 🔌 **REST API** - Node.js/Express backend
- ✅ **Testing** - 24 API tests with Jest

---

## 📂 Project Structure

```
Ealop Real Estate/
├── website/               # Next.js Web Application
│   ├── src/
│   │   ├── app/          # Pages (App Router)
│   │   │   ├── page.js           # Landing page
│   │   │   ├── properties/       # Property listings
│   │   │   ├── map/              # Interactive map
│   │   │   ├── about/            # About page
│   │   │   ├── contact/          # Contact form
│   │   │   └── admin/            # Admin panel
│   │   │       ├── page.js           # Login
│   │   │       ├── dashboard/        # Dashboard
│   │   │       ├── properties/       # Manage properties
│   │   │       └── inquiries/        # Manage inquiries
│   │   ├── components/   # Reusable components
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   └── PropertyCard.js
│   │   └── lib/          # Utilities
│   │       └── api.js            # API service layer
│   ├── public/           # Static assets
│   └── package.json
│
├── website/server/        # Backend API Server
│   ├── routes/           # API routes
│   │   ├── properties.js     # Property endpoints
│   │   ├── auth.js           # Authentication
│   │   └── contact.js        # Contact/inquiries
│   ├── middleware/       # Express middleware
│   │   └── auth.js           # JWT verification
│   ├── utils/            # Helper functions
│   │   ├── fileDb.js         # File-based database
│   │   └── roiCalculator.js  # ROI calculations
│   ├── data/             # JSON database
│   │   ├── properties.json
│   │   ├── users.json
│   │   └── inquiries.json
│   ├── tests/            # API tests
│   │   ├── properties.test.js
│   │   ├── auth.test.js
│   │   └── contact.test.js
│   ├── index.js          # Server entry
│   ├── config.js         # Configuration
│   └── package.json
│
└── website/mobile/        # React Native Mobile App
    ├── src/
    │   ├── screens/      # App screens
    │   │   ├── HomeScreen.js
    │   │   ├── PropertiesScreen.js
    │   │   ├── PropertyDetailScreen.js
    │   │   ├── MapScreen.js
    │   │   └── ProfileScreen.js
    │   ├── components/   # UI components
    │   │   └── PropertyCard.js
    │   ├── navigation/   # Navigation setup
    │   │   └── AppNavigator.js
    │   ├── services/     # API integration
    │   │   └── api.js
    │   └── theme/        # Design tokens
    │       └── colors.js
    ├── App.js            # App entry point
    └── package.json
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### 1. Web Application

```bash
cd website
npm install
npm run dev
```
**Access:** http://localhost:3000

### 2. Backend API

```bash
cd website/server
npm install
npm run dev
```
**Access:** http://localhost:5000/api

### 3. Mobile App

```bash
cd website/mobile
npm install
npx expo start
```
**Access:** 
- Web: http://localhost:8081
- Mobile: Scan QR with Expo Go app

### 4. Run Tests

```bash
cd website/server
npm test
```

---

## 🔑 Key Features

### Web Application
- ✨ Premium glassmorphism dark theme
- 🔍 Property search & filtering
- 🗺️ Interactive Leaflet map
- 📊 ROI calculator
- 📧 Contact form
- 🎨 Responsive design

### Admin Dashboard
- 🔐 JWT authentication
- 📈 Statistics overview
- 🏢 Property CRUD operations
- 💬 Inquiry management
- 🔍 Search & filters

### Mobile App
- 📱 Cross-platform (iOS/Android/Web)
- 🏠 Bottom tab navigation
- 🔄 Pull-to-refresh
- 🎯 Search & filters
- 👤 User authentication

### Backend API
- 🔌 RESTful endpoints
- 🔒 JWT authentication
- 📁 File-based database
- ✅ Input validation
- 🧪 Comprehensive tests

---

## 🌐 API Endpoints

### Properties
```
GET    /api/properties              # List properties
GET    /api/properties/:id          # Get property
POST   /api/properties              # Create (Admin)
PUT    /api/properties/:id          # Update (Admin)
DELETE /api/properties/:id          # Delete (Admin)
GET    /api/properties/stats        # Statistics
POST   /api/properties/:id/roi      # Calculate ROI
```

### Authentication
```
POST   /api/auth/register           # Register user
POST   /api/auth/login              # Login
GET    /api/auth/me                 # Get current user
PUT    /api/auth/profile            # Update profile
```

### Contact/Inquiries
```
POST   /api/contact                 # Submit inquiry
GET    /api/contact                 # List inquiries (Admin)
GET    /api/contact/:id             # Get inquiry (Admin)
PUT    /api/contact/:id             # Update inquiry (Admin)
DELETE /api/contact/:id             # Delete inquiry (Admin)
```

---

## 👤 Default Credentials

### Admin Access
- **URL:** http://localhost:3000/admin
- **Email:** `admin@ealop.lk`
- **Password:** `admin123`

### Test User
- **Email:** `test@ealop.lk`
- **Password:** `test123`

---

## 🧪 Testing

```bash
cd website/server
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # With coverage
```

**Test Coverage:**
- ✅ Properties API (11 tests)
- ✅ Auth API (7 tests)
- ✅ Contact API (6 tests)
- ✅ **Total: 24 tests passing**

---

## 🛠️ Tech Stack

### Frontend (Web)
- **Framework:** Next.js 14 (App Router)
- **Styling:** Vanilla CSS with Glassmorphism
- **Maps:** Leaflet + React-Leaflet
- **Icons:** Lucide React

### Frontend (Mobile)
- **Framework:** React Native + Expo
- **Navigation:** React Navigation
- **Styling:** React Native StyleSheet

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Auth:** JWT (jsonwebtoken)
- **Database:** File-based JSON
- **Testing:** Jest + Supertest

---

## 📱 Mobile App Configuration

### For Web Preview
API URL is set to `localhost:5000` by default.

### For Physical Device
Update `mobile/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://YOUR_LOCAL_IP:5000/api';
```
Find your IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)

---

## 🎨 Design System

### Color Palette
- **Primary:** `#6366f1` (Indigo)
- **Secondary:** `#8b5cf6` (Purple)
- **Background:** `#0a0a0f` (Dark)
- **Success:** `#10b981` (Green)
- **Warning:** `#f59e0b` (Amber)
- **Error:** `#ef4444` (Red)

### Typography
- **Font:** Inter (Google Fonts)
- **Sizes:** 12px - 48px (responsive)

---

## 📊 Database Schema

### Properties
```json
{
  "id": "string (UUID)",
  "title": "string",
  "type": "Hotel|Office|Warehouse|Factory|Retail",
  "location": "string",
  "district": "string",
  "price": "number",
  "area": "number",
  "roi": {
    "yearlyReturn": "number",
    "rentalYield": "number"
  },
  "features": ["string"],
  "status": "available|sold|pending",
  "featured": "boolean"
}
```

### Users
```json
{
  "id": "string (UUID)",
  "name": "string",
  "email": "string",
  "password": "string (hashed)",
  "role": "admin|user"
}
```

### Inquiries
```json
{
  "id": "string (UUID)",
  "name": "string",
  "email": "string",
  "message": "string",
  "status": "new|read|replied|closed"
}
```

---

## 🔒 Security

- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ CORS protection
- ✅ Input validation
- ✅ SQL injection prevention (no SQL used)
- ✅ XSS protection (React escaping)

---

## 📦 Dependencies

### Web Frontend
```json
{
  "next": "^14.0.0",
  "react": "^18.2.0",
  "leaflet": "^1.9.4",
  "lucide-react": "^0.263.1"
}
```

### Backend
```json
{
  "express": "^4.18.2",
  "jsonwebtoken": "^9.0.2",
  "bcryptjs": "^2.4.3",
  "cors": "^2.8.5"
}
```

### Mobile
```json
{
  "expo": "^54.0.0",
  "react-native": "^0.76.0",
  "@react-navigation/native": "^6.1.0",
  "expo-linear-gradient": "^14.0.0"
}
```

---

## ⚙️ Environment Variables

Create `.env` files:

### Backend (`website/server/.env`)
```env
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRE=30d
NODE_ENV=development
```

### Frontend (`website/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## 🚀 Deployment

### Production Ready! ✅

This platform is production-ready with:
- ✅ Environment configuration files
- ✅ Production build tested
- ✅ Comprehensive documentation
- ✅ Security best practices

### Quick Deploy

#### Web App → Vercel (Recommended)
1. Push code to GitHub
2. Import repository to [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

**Live in 5 minutes!** 🚀

#### API → Railway (Recommended)
1. Connect to [Railway](https://railway.app)
2. Deploy `server` folder
3. Add environment variables
4. Auto-deploys!

### Detailed Instructions

📖 **[Complete Deployment Guide](./DEPLOYMENT.md)**  
📋 **[Environment Variables Guide](./ENVIRONMENT_VARIABLES.md)**

### Platform Options

**Frontend:**
- Vercel (recommended) - Free tier available
- Netlify - Free tier available

**Backend:**
- Railway (recommended) - Free $5/month credit
- Render - Free tier available

**Database:**
- Current: File-based JSON (included)
- Future: PostgreSQL, MongoDB

### Post-Deployment

After deploying, verify:
- ✅ Frontend loads on production URL
- ✅ API endpoints respond correctly
- ✅ CORS configured for production
- ✅ SSL/HTTPS enabled
- ✅ Environment variables set

---

## 📈 Future Enhancements

- [ ] Real database (PostgreSQL/MongoDB)
- [ ] Image upload with Cloudinary
- [ ] Email notifications
- [ ] PDF report generation
- [ ] AI chatbot integration
- [ ] Document vault
- [ ] Real-time chat
- [ ] Payment gateway

---

## 📝 License

This project is for educational/portfolio purposes.

---

## 👨‍💻 Developer

Built with ❤️ using Next.js, React Native, and Express.js

---

## 📞 Support

For issues or questions:
- Check API docs: `http://localhost:5000/api`
- Review test files in `website/server/tests/`
- Check console logs for errors

---

**Status:** ✅ Production Ready  
**Last Updated:** January 2026  
**Version:** 1.0.0
