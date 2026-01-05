# 🚀 Ealop Real Estate - Deployment Guide

This guide will help you deploy the Ealop Real Estate platform to production.

## 📋 Prerequisites

Before deploying, make sure you have:
- ✅ GitHub account
- ✅ Vercel account (for frontend) - [Sign up](https://vercel.com)
- ✅ Railway account (for backend) - [Sign up](https://railway.app)
- ✅ Production-ready JWT secret
- ✅ All environment variables ready

---

## 🌐 Part 1: Deploy Frontend (Vercel)

### Step 1: Push Code to GitHub

```bash
cd "C:\Users\tuktukrentalkandy\Desktop\Ealop Real Estate\website"
git init
git add .
git commit -m "Initial commit - Ealop Real Estate Platform"
git remote add origin https://github.com/YOUR_USERNAME/ealop-real-estate.git
git push -u origin main
```

### Step 2: Connect Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"New Project"**
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset:** Next.js
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`

### Step 3: Add Environment Variables

In Vercel project settings → Environment Variables, add:

```
NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app
NEXT_PUBLIC_SITE_URL=https://your-site.vercel.app
NEXT_PUBLIC_SITE_NAME=Ealop Real Estate
```

> **Note:** Replace `your-backend-url` after deploying backend in Part 2

### Step 4: Deploy

1. Click **"Deploy"**
2. Wait 2-3 minutes for deployment
3. Your site will be live at `https://your-site.vercel.app`

---

## 🔧 Part 2: Deploy Backend (Railway)

### Step 1: Prepare Backend

Create a production start script. Update `server/package.json`:

```json
{
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js"
  }
}
```

### Step 2: Create Railway Project

1. Go to [railway.app](https://railway.app) and sign in
2. Click **"New Project"**
3. Select **"Deploy from GitHub repo"**
4. Choose your repository
5. Select the `server` directory as root

### Step 3: Configure Railway

In Railway project settings:

**Root Directory:**
```
server
```

**Build Command:** (leave empty, Railway auto-detects)

**Start Command:**
```
npm start
```

### Step 4: Add Environment Variables

In Railway → Variables, add:

```
PORT=5000
NODE_ENV=production
JWT_SECRET=your_super_secret_random_string_here_min_32_chars
JWT_EXPIRE=7d
ALLOWED_ORIGINS=https://your-site.vercel.app
```

> **IMPORTANT:** Generate a strong JWT secret:
> ```bash
> node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
> ```

### Step 5: Deploy

1. Railway will auto-deploy
2. Get your backend URL: `https://your-backend-XXXX.up.railway.app`
3. **Update Vercel env variable** `NEXT_PUBLIC_API_URL` with this URL

---

## 🔄 Part 3: Final Configuration

### Update CORS Origins (Backend)

1. Go to Railway → Variables
2. Update `ALLOWED_ORIGINS`:
   ```
   https://your-site.vercel.app,https://your-custom-domain.com
   ```

### Redeploy Services

1. **Vercel:** Settings → Deployments → Redeploy
2. **Railway:** Will auto-deploy on env variable change

---

## 🎯 Part 4: Custom Domain (Optional)

### Vercel (Frontend)

1. Go to Vercel → Settings → Domains
2. Add your domain: `www.ealop.lk`
3. Follow DNS configuration instructions
4. Add DNS records at your domain registrar

### Railway (Backend)

1. Go to Railway → Settings → Public Networking
2. Add custom domain: `api.ealop.lk`
3. Add CNAME record at your domain registrar

---

## ✅ Part 5: Post-Deployment Checklist

### 1. Test API Connection

Open browser console at your Vercel site:
```javascript
fetch('https://your-backend.railway.app/api/properties')
  .then(r => r.json())
  .then(console.log)
```

Should return properties list.

### 2. Test All Features

- ✅ Homepage loads
- ✅ Properties page shows all properties
- ✅ Property detail pages work
- ✅ Contact form submits
- ✅ Theme toggle works
- ✅ Mobile menu works
- ✅ Images load correctly

### 3. Performance Check

Run Google Lighthouse:
1. Open DevTools → Lighthouse
2. Run audit
3. Target: 90+ performance score

### 4. Security Check

- ✅ HTTPS enabled (both frontend & backend)
- ✅ JWT secret is production-ready
- ✅ No `.env` files in repository
- ✅ CORS configured correctly

---

## 🐛 Troubleshooting

### Issue: "Failed to load properties"

**Solution:** Check CORS configuration
- Verify `ALLOWED_ORIGINS` in Railway includes Vercel URL
- Redeploy backend after updating

### Issue: Build fails on Vercel

**Solution:** Check build logs
- Missing environment variables?
- Check `NEXT_PUBLIC_API_URL` is set
- Verify Node.js version compatibility

### Issue: 500 errors on backend

**Solution:** Check Railway logs
- Railway → Deployments → View logs
- Look for startup errors
- Verify all env variables are set

---

## 📱 Part 6: Mobile App Deployment (Optional)

### Expo Build

```bash
cd mobile
npx expo build:android
npx expo build:ios
```

### Update API URL

Update `mobile/src/services/api.js`:
```javascript
const API_URL = 'https://your-backend.railway.app';
```

### Publish

```bash
npx expo publish
```

---

## 🔄 Continuous Deployment

Both Vercel and Railway support automatic deployments:

- **Push to `main` branch** → Auto-deploy to production
- **Push to `dev` branch** → Can configure preview deployments

---

## 📊 Monitoring

### Vercel Analytics

1. Go to Vercel → Analytics
2. Enable analytics
3. Monitor traffic and performance

### Railway Metrics

1. Go to Railway → Metrics
2. Monitor CPU, memory, bandwidth
3. Set up usage alerts

---

## 🎉 You're Live!

Your platform is now deployed:
- 🌐 **Frontend:** https://your-site.vercel.app
- 🔧 **Backend:** https://your-backend.railway.app
- 📱 **Mobile:** Available via Expo

---

## 📞 Need Help?

Common resources:
- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

---

**🎊 Congratulations! Your platform is now live!**
