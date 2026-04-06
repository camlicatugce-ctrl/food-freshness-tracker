# Food Freshness Tracker - Easy Deployment Guide

All files are ready! Just follow these steps to deploy your app.

---

## Your Project Structure (Already Created)

```
food-freshness-tracker/
├── api/
│   └── extract-date.js        ✅ Backend function (calls Claude)
├── public/
│   └── index.html             ✅ Frontend app
├── package.json               ✅ Project config
└── .gitignore                 ✅ Git ignore rules
```

All 4 files are ready. You just need to deploy them!

---

## Step 1: Create GitHub Account

1. Go to **https://github.com/signup**
2. Create a free account (takes 2 minutes)
3. Verify your email

---

## Step 2: Create GitHub Repository

1. Go to **https://github.com/new**
2. Repository name: `food-freshness-tracker`
3. Description: `AI-powered food waste reduction app`
4. Choose **Public** (free)
5. Click **Create Repository**

---

## Step 3: Upload Files to GitHub

### Option A: Using GitHub's Web Interface (Easiest - No Command Line)

1. Go to your new repository
2. Click **Add file** → **Upload files**
3. Download all 4 files from this guide:
   - `api/extract-date.js`
   - `public/index.html`
   - `package.json`
   - `.gitignore`

4. Drag & drop these files into GitHub
5. Create two folders in GitHub:
   - Create `api/` folder first, then upload `extract-date.js` inside
   - Create `public/` folder first, then upload `index.html` inside

Actually, **let me simplify this** - use the Terminal method below (it's faster).

### Option B: Using Terminal (Recommended)

If you have Git installed:

```bash
# 1. Navigate to where you want the project
cd ~/Desktop

# 2. Clone the repository (replace YOUR_USERNAME)
git clone https://github.com/YOUR_USERNAME/food-freshness-tracker.git
cd food-freshness-tracker

# 3. Create the folder structure
mkdir -p api public

# 4. Copy the files you received into the project
# Place api/extract-date.js in the api/ folder
# Place public/index.html in the public/ folder
# Place package.json in the root folder
# Place .gitignore in the root folder

# 5. Upload to GitHub
git add .
git commit -m "Initial commit: food tracker with Claude API"
git push origin main
```

Don't have Git? Go to **https://git-scm.com/download** to install it (2 min install).

---

## Step 4: Deploy to Vercel

1. Go to **https://vercel.com/new**
2. Click **Import Git Repository**
3. Paste your GitHub repo URL or select from list
4. Click **Import**

### **Important: Add Your Claude API Key**

Before clicking "Deploy":

1. Scroll down to **Environment Variables**
2. Add these variables:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** Your Claude API key (get it from https://console.anthropic.com)

3. Click **Deploy**

**Wait 30-60 seconds** for Vercel to build and deploy.

---

## Step 5: Get Your Live URL

Once deployed, Vercel gives you a URL like:
```
https://food-freshness-tracker-[random].vercel.app
```

**That's your live app!** 🎉

Click the URL to open it in your browser.

---

## Step 6: Test It

1. Open your Vercel URL
2. Click **📷 Take Photo**
3. Click **Start Camera**
4. Allow camera access
5. Take a photo of ANY text (food package, book, etc.)
6. Click **Capture**
7. Watch Claude read the text! ✨

---

## Troubleshooting

### "Camera not working"
- Make sure you granted camera permissions
- Works best on mobile/phone
- HTTPS required (Vercel provides this automatically)

### "API Key Error"
- Check your key at https://console.anthropic.com
- Go to Vercel Dashboard > Settings > Environment Variables
- Make sure `ANTHROPIC_API_KEY` is set correctly
- Redeploy if you changed it

### "Can't detect date"
- Make sure the text is clear and visible
- Try better lighting
- Try different angles
- The API will say "DATE_NOT_FOUND" if it can't read it

### "GitHub not uploading files"
- Make sure you created the `api/` and `public/` folders first
- Files need to be in the correct folders
- Check that the files are actually uploaded by refreshing GitHub

---

## How Much Does This Cost?

✅ **Vercel hosting:** FREE (Hobby plan - unlimited)  
✅ **Claude API:** FREE for first $5 of credit  
✅ **Then:** ~$0.002 per image scan (very cheap)

**Total:** FREE to start, then pennies per scan

---

## You're Done! 🚀

Your app is now:
- ✅ Live on the internet
- ✅ Using Claude's AI to read dates
- ✅ Tracking food expiration
- ✅ Free to run

---

## Next Steps (Optional)

Once deployed and working, you could add:

1. **Save data to database** — Keep food list when closing app
2. **Push notifications** — Remind users before expiration
3. **Recipe suggestions** — Suggest meals for expiring items
4. **Mobile app** — Turn into iOS/Android app
5. **Share with family** — Multiple users, shared fridge

---

## Need Help?

- **Vercel docs:** https://vercel.com/docs
- **Claude API docs:** https://docs.claude.com
- **Git help:** https://git-scm.com/book/en/v2

**You've got this!** 💪
