# Deployment Instructions

## Prerequisites

- Git installed
- Node.js v18+ installed
- Railway account (for backend)
- Vercel account (for frontend)

---

## Backend Deployment (Railway)

### Step 1: Prepare for Deployment

1. **Create a Railway account** at https://railway.app
2. **Install Railway CLI** (optional):
   ```bash
   npm install -g @railway/cli
   ```

### Step 2: Create a New Project on Railway

1. Go to https://railway.app/dashboard
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Connect your GitHub account and select your repository
5. Select the `server` directory as the root

### Step 3: Configure Environment Variables

In your Railway dashboard, go to Variables and add:

```
DATABASE_URL=file:./dev.db
NODE_ENV=production
PORT=3000
```

### Step 4: Configure Build Settings

Railway should auto-detect Node.js. If not, add these settings:

- **Root Directory**: `server`
- **Build Command**: `npm install && npm run db:push`
- **Start Command**: `npm start`

### Step 5: Deploy

Railway will automatically deploy. Once complete, you'll get a URL like:

```
https://your-app.up.railway.app
```

Save this URL - you'll need it for the frontend!

---

## Frontend Deployment (Vercel)

### Step 1: Prepare Environment Variable

1. **Create `.env` file** in the client directory (if not exists):

   ```bash
   cd client
   echo "VITE_API_URL=https://your-railway-app.up.railway.app" > .env
   ```

2. Replace `your-railway-app.up.railway.app` with your actual Railway URL from above

### Step 2: Deploy to Vercel

#### Option A: Using Vercel Dashboard (Recommended)

1. Go to https://vercel.com/dashboard
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Vite
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add Environment Variable:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://your-railway-app.up.railway.app`
6. Click "Deploy"

#### Option B: Using Vercel CLI

```bash
cd client
npm install -g vercel
vercel login
vercel --prod
```

When prompted:

- Set up and deploy: **Y**
- Which scope: Select your account
- Link to existing project: **N**
- Project name: **ombudsman-portal** (or your choice)
- In which directory is your code: **./**
- Override settings: **Y**
  - Build Command: `npm run build`
  - Output Directory: `dist`

### Step 3: Add Environment Variable on Vercel

1. Go to your project on Vercel dashboard
2. Go to Settings → Environment Variables
3. Add:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://your-railway-app.up.railway.app`
4. Redeploythe project

Your app will be live at:

```
https://your-project.vercel.app
```

---

## Alternative: Backend Deployment (Render)

If you prefer Render over Railway:

### Step 1: Create Render Account

Go to https://render.com and sign up

### Step 2: Create New Web Service

1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure:
   - **Name**: ombudsman-backend
   - **Root Directory**: `server`
   - **Environment**: Node
   - **Build Command**: `npm install && npm run db:push`
   - **Start Command**: `npm start`

### Step 3: Add Environment Variables

```
DATABASE_URL=file:./dev.db
NODE_ENV=production
```

### Step 4: Deploy

Render will build and deploy. You'll get a URL like:

```
https://ombudsman-backend.onrender.com
```

---

## Testing Deployment

### 1. Test Backend API

```bash
curl https://your-backend-url.com/api/health
```

Should return:

```json
{ "status": "OK", "message": "Ombudsman Portal API is running" }
```

### 2. Test Frontend

1. Visit your Vercel URL
2. Try submitting a test complaint
3. Track the complaint using the reference number
4. Check the admin dashboard

### 3. Test End-to-End

1. Submit a complaint from the frontend
2. Verify it's stored in the backend
3. Check analytics in admin dashboard
4. Update complaint status

---

## Troubleshooting

### Backend Issues

**Database not initializing:**

```bash
# SSH into Railway/Render and run:
npm run db:push
```

**Environment variables not working:**

- Double-check they're set in the platform dashboard
- Restart the service after adding variables

### Frontend Issues

**API calls failing (CORS errors):**

- Ensure `VITE_API_URL` is set correctly
- Backend needs to allow your frontend domain in CORS settings

**Build fails:**

```bash
# Clean install:
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## Post-Deployment Checklist

- [ ] Backend API health check returns OK
- [ ] Frontend loads without errors
- [ ] Can submit a complaint
- [ ] Can track a complaint
- [ ] Admin dashboard loads
- [ ] AI sentiment analysis working
- [ ] Blockchain hash generated for each complaint

---

## Custom Domain (Optional)

### For Vercel:

1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as prompted

### For Railway:

1. Go to Project Settings → Domains
2. Add custom domain
3. Update your DNS settings

---

## Monitoring

### Railway:

- View logs in real-time from the dashboard
- Monitor resource usage

### Vercel:

- Check deployment logs
- Monitor function invocations
- View analytics in dashboard

---

## Support

If you encounter issues:

- **Railway**: https://railway.app/help
- **Vercel**: https://vercel.com/support
- **Render**: https://render.com/docs

Good luck with your deployment! 🚀
