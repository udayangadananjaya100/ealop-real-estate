# Environment Variables Documentation

Complete guide for all environment variables used in the Ealop Real Estate platform.

## 📋 Frontend Environment Variables

Location: `website/.env.local` (create from `.env.example`)

### Required Variables

#### `NEXT_PUBLIC_API_URL`
- **Type:** URL
- **Required:** Yes
- **Description:** Backend API endpoint
- **Development:** `http://localhost:5000`
- **Production:** `https://your-backend.railway.app`
- **Example:** `NEXT_PUBLIC_API_URL=http://localhost:5000`

#### `NEXT_PUBLIC_SITE_URL`
- **Type:** URL
- **Required:** Yes
- **Description:** Your frontend URL
- **Development:** `http://localhost:3000`
- **Production:** `https://your-site.vercel.app`
- **Example:** `NEXT_PUBLIC_SITE_URL=http://localhost:3000`

#### `NEXT_PUBLIC_SITE_NAME`
- **Type:** String
- **Required:** Yes
- **Description:** Site name for metadata
- **Example:** `NEXT_PUBLIC_SITE_NAME=Ealop Real Estate`

### Optional Variables

#### `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
- **Type:** API Key
- **Required:** No
- **Description:** Google Maps API key for enhanced map features
- **How to get:**
  1. Go to [Google Cloud Console](https://console.cloud.google.com)
  2. Create a project
  3. Enable Maps JavaScript API
  4. Create credentials → API Key
- **Example:** `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXX`

#### `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- **Type:** Tracking ID
- **Required:** No
- **Description:** Google Analytics measurement ID
- **How to get:**
  1. Go to [Google Analytics](https://analytics.google.com)
  2. Create a property
  3. Get measurement ID (format: G-XXXXXXXXXX)
- **Example:** `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`

---

## 🔧 Backend Environment Variables

Location: `server/.env` (create from `.env.example`)

### Required Variables

#### `PORT`
- **Type:** Number
- **Required:** Yes (but has default)
- **Description:** Server port number
- **Development:** `5000`
- **Production:** `5000` or Railway auto-assigned
- **Example:** `PORT=5000`

#### `NODE_ENV`
- **Type:** String
- **Required:** Yes
- **Description:** Node environment
- **Values:** `development` | `production` | `test`
- **Example:** `NODE_ENV=production`

#### `JWT_SECRET`
- **Type:** String (min 32 characters)
- **Required:** Yes
- **Description:** Secret key for JWT token signing
- **⚠️ Security:** MUST be unique and random in production
- **How to generate:**
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```
- **Example:** `JWT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6`
- **❌ Never use:** Simple strings like "secret123" or "myapp"

#### `JWT_EXPIRE`
- **Type:** String (zeit/ms format)
- **Required:** Yes
- **Description:** JWT token expiration time
- **Common values:** `7d` (7 days), `30d` (30 days), `24h` (24 hours)
- **Example:** `JWT_EXPIRE=7d`

#### `ALLOWED_ORIGINS`
- **Type:** Comma-separated URLs
- **Required:** Yes
- **Description:** CORS allowed origins
- **Development:** `http://localhost:3000,http://localhost:8081`
- **Production:** `https://your-site.vercel.app,https://your-domain.com`
- **Example:** `ALLOWED_ORIGINS=http://localhost:3000,http://localhost:8081`

### Optional Variables

#### `MAX_FILE_SIZE`
- **Type:** Number (bytes)
- **Required:** No
- **Description:** Maximum file upload size
- **Default:** `10485760` (10MB)
- **Example:** `MAX_FILE_SIZE=10485760`

#### `UPLOAD_PATH`
- **Type:** Path
- **Required:** No
- **Description:** Directory for file uploads
- **Default:** `./uploads`
- **Example:** `UPLOAD_PATH=./uploads`

### Email Configuration (Optional)

Only needed if you want automated email notifications from contact form:

#### `SMTP_HOST`
- **Type:** String
- **Required:** No
- **Description:** SMTP server hostname
- **Gmail:** `smtp.gmail.com`
- **Example:** `SMTP_HOST=smtp.gmail.com`

#### `SMTP_PORT`
- **Type:** Number
- **Required:** No
- **Description:** SMTP port
- **Gmail:** `587`
- **Example:** `SMTP_PORT=587`

#### `SMTP_USER`
- **Type:** Email
- **Required:** No
- **Description:** SMTP username (usually your email)
- **Example:** `SMTP_USER=your_email@gmail.com`

#### `SMTP_PASS`
- **Type:** String
- **Required:** No
- **Description:** SMTP password or app password
- **Gmail:** Use [App Password](https://support.google.com/accounts/answer/185833)
- **Example:** `SMTP_PASS=your_app_password_here`

#### `EMAIL_FROM`
- **Type:** Email
- **Required:** No
- **Description:** "From" address for automated emails
- **Example:** `EMAIL_FROM=noreply@ealop.com`

---

## 🔐 Security Best Practices

### DO ✅
- ✅ Use strong random JWT secrets in production
- ✅ Keep `.env` files in `.gitignore`
- ✅ Use different secrets for dev/prod
- ✅ Rotate JWT secrets periodically
- ✅ Use HTTPS in production
- ✅ Restrict CORS origins to known domains

### DON'T ❌
- ❌ Commit `.env` files to git
- ❌ Use simple or guessable JWT secrets
- ❌ Share secrets in public channels
- ❌ Use development secrets in production
- ❌ Allow all origins in CORS (`*`)

---

## 📝 Setup Instructions

### Development Setup

1. **Frontend:**
   ```bash
   cd website
   cp .env.example .env.local
   # Edit .env.local with your values
   ```

2. **Backend:**
   ```bash
   cd server
   cp .env.example .env
   # Edit .env with your values
   ```

### Production Setup (Vercel + Railway)

1. **Vercel (Frontend):**
   - Go to Project Settings → Environment Variables
   - Add each `NEXT_PUBLIC_*` variable
   - Redeploy

2. **Railway (Backend):**
   - Go to Variables tab
   - Add each variable (without `NEXT_PUBLIC_` prefix)
   - Auto-redeploys

---

## 🧪 Testing Configuration

Verify your environment variables are working:

### Frontend Test
```bash
# In browser console
console.log(process.env.NEXT_PUBLIC_API_URL)
# Should show your API URL
```

### Backend Test
```bash
# In server terminal
node -e "console.log(process.env.JWT_SECRET)"
# Should show your JWT secret
```

### API Connection Test
```javascript
// In browser console
fetch(process.env.NEXT_PUBLIC_API_URL + '/api/properties')
  .then(r => r.json())
  .then(console.log)
// Should return properties list
```

---

## 🔄 Updating Variables

### Development
1. Edit `.env.local` or `.env`
2. Restart server
3. Changes take effect immediately

### Production

**Vercel:**
1. Update in dashboard
2. Trigger redeploy
3. Changes live after build

**Railway:**
1. Update in dashboard
2. Auto-redeploys
3. Changes live after restart

---

## ❓ Troubleshooting

### "undefined" in frontend
- **Cause:** Variable missing `NEXT_PUBLIC_` prefix
- **Fix:** Add prefix and rebuild

### CORS errors
- **Cause:** Frontend URL not in `ALLOWED_ORIGINS`
- **Fix:** Add URL to backend env variable

### JWT errors
- **Cause:** Secret mismatch or missing
- **Fix:** Ensure same secret across all instances

---

**Need help?** Check [DEPLOYMENT.md](./DEPLOYMENT.md) for full deployment guide.
