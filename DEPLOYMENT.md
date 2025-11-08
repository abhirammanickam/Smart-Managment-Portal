# Deployment Guide - Smart Facility Maintenance Portal

## 🚀 Quick Start Commands

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
The app will open at: **http://localhost:3000**

### 3. Build for Production
```bash
npm run build
```
This creates an optimized production build in the `dist` folder.

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🌐 Deployment Options

### Option 1: Vercel (Easiest - Recommended)

**Install Vercel CLI:**
```bash
npm install -g vercel
```

**Deploy:**
```bash
vercel
```
Follow the prompts. Your app will be live at: `https://your-project.vercel.app`

**For production deployment:**
```bash
vercel --prod
```

**Direct deployment without CLI:**
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Import your repository
4. Vercel auto-detects Vite and deploys automatically

---

### Option 2: Netlify

**Install Netlify CLI:**
```bash
npm install -g netlify-cli
```

**Login:**
```bash
netlify login
```

**Deploy:**
```bash
# Build first
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

**Or use Netlify Drop:**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop your `dist` folder
3. Get instant live link!

---

### Option 3: GitHub Pages

**Install gh-pages:**
```bash
npm install --save-dev gh-pages
```

**Add to package.json scripts:**
```json
"deploy": "npm run build && gh-pages -d dist"
```

**Deploy:**
```bash
npm run deploy
```

**Setup:**
1. Go to repository Settings → Pages
2. Select source: `gh-pages` branch
3. Your app will be at: `https://username.github.io/repo-name`

---

### Option 4: Surge.sh

**Install Surge:**
```bash
npm install -g surge
```

**Deploy:**
```bash
npm run build
cd dist
surge
```
Follow prompts. Your app will be at: `https://your-project.surge.sh`

---

### Option 5: Firebase Hosting

**Install Firebase CLI:**
```bash
npm install -g firebase-tools
```

**Login:**
```bash
firebase login
```

**Initialize:**
```bash
firebase init hosting
```
- Select `dist` as public directory
- Configure as single-page app: Yes

**Deploy:**
```bash
npm run build
firebase deploy
```

---

### Option 6: Render

1. Go to [render.com](https://render.com)
2. Create new Static Site
3. Connect your GitHub repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy automatically on every push

---

## 📋 Complete Command Reference

### Development
```bash
# Install dependencies
npm install

# Start dev server (port 3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Deployment (Vercel)
```bash
npm install -g vercel
vercel                    # First deployment
vercel --prod             # Production deployment
```

### Deployment (Netlify)
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Deployment (GitHub Pages)
```bash
npm install --save-dev gh-pages
npm run deploy
```

### Deployment (Surge)
```bash
npm install -g surge
npm run build
cd dist && surge
```

---

## 🔗 Quick Access Links

After deployment, you'll get a live URL. Share these demo credentials:

**Employee:**
- Email: `john@company.com`
- Password: `123`

**Admin:**
- Email: `admin@company.com`
- Password: `admin`

---

## 🛠️ Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change port in vite.config.js
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### LocalStorage Issues
- Clear browser localStorage if you need to reset data
- Open DevTools → Application → Local Storage → Clear

---

## 📝 Notes

- All data is stored in browser localStorage (no backend needed)
- The app works offline after first load
- Data persists across browser sessions
- Each user's browser has independent data storage

