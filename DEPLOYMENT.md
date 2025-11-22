# Deployment Guide - Vercel

Complete guide to deploy the Prompt Optimizer to Vercel.

## 📋 Prerequisites

1. **GitHub Account** - [github.com](https://github.com)
2. **Vercel Account** - [vercel.com](https://vercel.com) (sign in with GitHub)
3. **Git installed** - Check with `git --version`

---

## 🚀 Step-by-Step Deployment

### Step 1: Prepare Your Repository

```bash
# Navigate to project root
cd /mnt/c/Users/aksha/OneDrive/Desktop/promptoptimizer

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Prompt Optimizer with FastAPI backend and modern frontend"
```

### Step 2: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `prompt-optimizer` (or your choice)
3. Description: "Reduce LLM prompt tokens by 40-70% with AI-powered optimization"
4. Choose **Public** or **Private**
5. **Don't** initialize with README (we already have one)
6. Click **Create repository**

### Step 3: Push to GitHub

```bash
# Add remote (replace with YOUR username)
git remote add origin https://github.com/YOUR_USERNAME/prompt-optimizer.git

# Set main branch
git branch -M main

# Push
git push -u origin main
```

### Step 4: Deploy to Vercel

#### Option A: Via Vercel Dashboard (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Import Git Repository**
3. Select your `prompt-optimizer` repository
4. Vercel will auto-detect the `vercel.json` configuration
5. Click **Deploy**

#### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
cd /mnt/c/Users/aksha/OneDrive/Desktop/promptoptimizer
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: prompt-optimizer
# - Directory: ./
# - Override settings? No

# Deploy to production
vercel --prod
```

### Step 5: Configure Environment Variables (if needed)

If you want to use Deep mode with LLM API keys:

1. Go to your project in Vercel dashboard
2. Click **Settings** → **Environment Variables**
3. Add:
   - `OPENAI_API_KEY` = your key
   - `ANTHROPIC_API_KEY` = your key
4. Click **Save**
5. Redeploy the project

---

## 🔧 Vercel Configuration Explained

Our `vercel.json` file:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "backend/main.py",        // FastAPI backend
      "use": "@vercel/python"           // Python runtime
    },
    {
      "src": "frontend/**",             // Static frontend
      "use": "@vercel/static"           // Static files
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",               // API routes → backend
      "dest": "backend/main.py"
    },
    {
      "src": "/(.*)",                   // Everything else → frontend
      "dest": "frontend/$1"
    }
  ]
}
```

This setup:
- ✅ Serves frontend from root
- ✅ Proxies `/api/*` to FastAPI backend
- ✅ Single domain deployment
- ✅ No CORS issues!

---

## 🌐 Accessing Your Deployment

After deployment, you'll get a URL like:
```
https://prompt-optimizer.vercel.app
```

**Test it:**
1. Visit the URL
2. Enter a prompt
3. Click "Optimize"
4. See results!

---

## 🔄 Updating Your Deployment

Whenever you make changes:

```bash
# Make your changes
# ...

# Commit
git add .
git commit -m "Updated feature X"

# Push
git push

# Vercel auto-deploys on push! 🎉
```

---

## 🐛 Troubleshooting

### Issue: Backend Not Working

**Check:**
1. Vercel logs: `vercel logs`
2. Python version in `requirements.txt`
3. Environment variables set correctly

**Fix:**
- Ensure `vercel.json` is in root
- Check Python dependencies are listed
- Verify CORS settings

### Issue: Frontend Shows Blank

**Check:**
1. Browser console for errors (F12)
2. Network tab for failed requests
3. `script.js` API URL configuration

**Fix:**
- Clear browser cache (Ctrl+Shift+R)
- Check `API_BASE_URL` in `script.js`
- Verify routes in `vercel.json`

### Issue: API 404 Errors

**Check:**
- Routes in `vercel.json`
- FastAPI endpoints in `backend/infrastructure/api/routes.py`

**Fix:**
- Ensure routes start with `/api/`
- Check backend logs in Vercel dashboard

---

## 📊 Vercel Features to Explore

### 1. **Analytics**
- Track page views
- Monitor performance
- See visitor stats

### 2. **Deployment Previews**
- Every git branch gets a preview URL
- Test before merging to main

### 3. **Custom Domain**
- Add your own domain in project settings
- Free SSL certificates

### 4. **Edge Functions**
- Optional: Convert parts to edge for even faster responses

---

## 💰 Vercel Pricing

**Free Tier** (Hobby):
- ✅ Unlimited deployments
- ✅ 100 GB bandwidth/month
- ✅ Serverless functions
- ✅ Perfect for this project!

**Pro Tier** ($20/month):
- More bandwidth
- Team collaboration
- Advanced analytics

---

## 🎯 Post-Deployment Checklist

- [ ] Frontend loads correctly
- [ ] API health check works (`/api/health`)
- [ ] Optimization endpoint works
- [ ] All 4 modes function properly
- [ ] UI is responsive on mobile
- [ ] No console errors
- [ ] Analytics enabled (optional)
- [ ] Custom domain added (optional)

---

## 🚀 Next Steps

After deployment:

1. **Share your project!**
   - Add deployment URL to GitHub README
   - Share on Twitter/LinkedIn
   - Show it in your portfolio

2. **Monitor usage**
   - Check Vercel analytics
   - Monitor function usage
   - Track errors in logs

3. **Iterate**
   - Collect user feedback
   - Add new features
   - Optimize performance

---

## 📞 Support

**Vercel Support:**
- Docs: [vercel.com/docs](https://vercel.com/docs)
- Community: [github.com/vercel](https://github.com/vercel/vercel/discussions)

**Project Issues:**
- Create an issue on your GitHub repo
- Check the walkthrough documentation

---

**Deployment complete! Your Prompt Optimizer is now live! 🎉**
