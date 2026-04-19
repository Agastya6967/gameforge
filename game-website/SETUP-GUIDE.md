# 🎮 COMPLETE SETUP GUIDE FOR GAMEFORGE
## Your Android Game Distribution Website

This guide assumes you know NOTHING about coding or websites. Follow every step carefully!

---

## 📦 WHAT YOU'LL NEED (Free Accounts)

1. **GitHub account** - To store your code and APK files
2. **Vercel account** - To host your website
3. **Supabase account** - Database for users, ratings, etc.
4. **Cloudinary account** - To store user screenshots

---

## STEP 1: CREATE ALL ACCOUNTS (15 minutes)

### 1A. Create GitHub Account
1. Go to https://github.com
2. Click "Sign up" (top right)
3. Enter your email, create a password
4. Verify your email
5. ✅ Done! Keep this tab open

### 1B. Create Vercel Account
1. Go to https://vercel.com
2. Click "Sign Up"
3. Click "Continue with GitHub" (easier!)
4. Allow Vercel to access your GitHub
5. ✅ Done! Keep this tab open

### 1C. Create Supabase Account
1. Go to https://supabase.com
2. Click "Start your project"
3. Click "Sign in with GitHub"
4. Allow Supabase to access your GitHub
5. ✅ Done! Keep this tab open

### 1D. Create Cloudinary Account
1. Go to https://cloudinary.com
2. Click "Sign Up For Free"
3. Fill in your details (name, email, password)
4. Verify your email
5. ✅ Done! Keep this tab open

---

## STEP 2: SETUP SUPABASE DATABASE (10 minutes)

### 2A. Create a New Project
1. In Supabase dashboard, click "New Project"
2. Give it a name: "gameforge" (or anything you like)
3. Create a **strong** database password (SAVE THIS PASSWORD!)
4. Select region: Choose closest to you
5. Click "Create new project"
6. Wait 2-3 minutes for setup to complete

### 2B. Get Your API Keys
1. In your Supabase project, click "Settings" (left sidebar, bottom)
2. Click "API" in the settings menu
3. You'll see two important things:
   - **Project URL** (looks like: https://abcdefgh.supabase.co)
   - **anon public key** (long text starting with "eyJ...")
4. **COPY THESE BOTH** - Paste them in a notepad for now
5. ✅ Keep this tab open

### 2C. Setup Database Tables
1. In Supabase, click "SQL Editor" (left sidebar)
2. Click "New query"
3. Open the file `supabase-setup.sql` I created for you
4. **Copy ALL the text** from that file
5. **Paste it** into the Supabase SQL Editor
6. Click "RUN" (bottom right)
7. You should see "Success. No rows returned"
8. ✅ Database is ready!

### 2D. Enable Google Authentication (Optional but Recommended)
1. In Supabase, go to "Authentication" → "Providers"
2. Find "Google" and toggle it ON
3. Follow the instructions to create Google OAuth credentials
   - Or skip this step - users can still sign up with email

---

## STEP 3: SETUP CLOUDINARY (5 minutes)

### 3A. Get Your Credentials
1. In Cloudinary dashboard (after login)
2. You'll see your "Dashboard" page
3. Find these three things at the top:
   - **Cloud Name** (example: "dk1abc2xyz")
   - **API Key** (example: "123456789012345")
   - **API Secret** (example: "Ab12Cd34...")
4. **COPY the Cloud Name** - Save it in notepad

### 3B. Create Upload Preset
1. Click "Settings" (top right, gear icon)
2. Click "Upload" tab
3. Scroll down to "Upload presets"
4. Click "Add upload preset"
5. Name it: "game_screenshots"
6. Set **Signing Mode** to "Unsigned"
7. Click "Save"
8. **COPY the preset name: "game_screenshots"**
9. ✅ Done!

---

## STEP 4: UPLOAD CODE TO GITHUB (10 minutes)

### 4A. Install Git (One-time setup)
**Windows:**
1. Download Git from: https://git-scm.com/download/win
2. Run the installer
3. Click "Next" on everything (default settings are fine)

**Mac:**
1. Open "Terminal" (search in Spotlight)
2. Type: `git --version` and press Enter
3. If it says "install command line tools", click "Install"

**Linux:**
You probably already have it!

### 4B. Create GitHub Repository
1. Go to https://github.com
2. Click the "+" icon (top right) → "New repository"
3. Name it: "gameforge" (or any name you want)
4. Keep it **Public** (free hosting only works with public repos)
5. **DO NOT** check "Add a README"
6. Click "Create repository"
7. ✅ Keep this page open - you'll need it!

### 4C. Upload Your Code

**IMPORTANT**: First, get all the website code I created:
- All the files are in the `/home/claude/game-website/` folder
- You need to copy this entire folder to your computer

**Then follow these steps:**

1. Open Terminal (Mac/Linux) or Command Prompt (Windows)
2. Navigate to where you saved the website folder:
   ```
   cd path/to/game-website
   ```
   (Replace "path/to/game-website" with actual path)

3. Type these commands **one by one** (press Enter after each):
   ```
   git init
   ```
   ```
   git add .
   ```
   ```
   git commit -m "Initial commit"
   ```

4. Go back to your GitHub repository page (from step 4B)
5. Copy the commands shown under "push an existing repository"
   - It looks like: `git remote add origin https://github.com/YOUR-USERNAME/gameforge.git`
6. Paste and run those commands in Terminal

7. ✅ Your code is now on GitHub!

---

## STEP 5: CONFIGURE ENVIRONMENT VARIABLES (5 minutes)

### 5A. Create .env.local File
1. In your `game-website` folder, create a new file called `.env.local`
2. Copy this template:

```
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY

# Cloudinary Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=YOUR_CLOUDINARY_CLOUD_NAME
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=game_screenshots
```

3. **Replace the values:**
   - `YOUR_SUPABASE_URL` → Paste the Project URL from Step 2B
   - `YOUR_SUPABASE_ANON_KEY` → Paste the anon key from Step 2B
   - `YOUR_CLOUDINARY_CLOUD_NAME` → Paste your Cloud Name from Step 3A
   - Keep `game_screenshots` as is

4. Save the file
5. ✅ Configuration ready!

**IMPORTANT**: This file is gitignored, so it won't upload to GitHub (that's good for security!)

---

## STEP 6: DEPLOY TO VERCEL (5 minutes)

### 6A. Import Your Project
1. Go to https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Find your "gameforge" repository
4. Click "Import"

### 6B. Configure Environment Variables
1. Before deploying, click "Environment Variables"
2. Add EACH variable from your .env.local file:
   
   **Variable 1:**
   - Name: `NEXT_PUBLIC_SUPABASE_URL`
   - Value: (paste your Supabase URL)
   
   **Variable 2:**
   - Name: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Value: (paste your Supabase anon key)
   
   **Variable 3:**
   - Name: `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
   - Value: (paste your Cloudinary cloud name)
   
   **Variable 4:**
   - Name: `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`
   - Value: `game_screenshots`

3. Click "Deploy"
4. Wait 2-3 minutes...
5. 🎉 **YOUR WEBSITE IS LIVE!**

### 6C. Get Your Website URL
1. After deployment, you'll see "Congratulations!"
2. Your website URL will be shown (like: https://gameforge.vercel.app)
3. Click "Visit" to see your website!
4. ✅ **DONE!**

---

## STEP 7: UPLOAD YOUR FIRST GAME (10 minutes)

### 7A. Upload APK to GitHub Releases
1. Go to your GitHub repository
2. Click "Releases" (right sidebar)
3. Click "Create a new release"
4. In "Tag version", type: `v1.0`
5. In "Release title", type: `Version 1.0`
6. Click "Attach files"
7. Upload your APK file
8. Click "Publish release"
9. Wait for upload to complete

### 7B. Get the APK Download URL
1. After release is published, right-click on the APK file
2. Click "Copy link address"
3. **Save this URL** - it will look like:
   `https://github.com/username/gameforge/releases/download/v1.0/game.apk`

### 7C. Add Game to Your Website
1. Go to your website (the Vercel URL)
2. Click "SIGN IN"
3. Create an account with your email
4. After signing in, click "UPLOAD GAME"
5. Fill in the form:
   - Title: Your game name
   - Description: What's your game about?
   - Category: Choose one
   - GitHub Release URL: Paste the URL from step 7B
   - Icon URL: (Optional) Link to a game icon image
6. Click "Upload Game"
7. 🎉 **YOUR FIRST GAME IS LIVE!**

---

## STEP 8: TEST EVERYTHING (5 minutes)

### ✅ Test Checklist:
1. ☐ Can you see your game on the homepage?
2. ☐ Click "DOWNLOAD" - does it download the APK?
3. ☐ Sign out and sign in again - does it work?
4. ☐ Click "Rate" on your game - can you add a rating?
5. ☐ Click "Share" - can you upload a screenshot?
6. ☐ Search for your game - does it work?
7. ☐ Filter by category - does it work?

If ALL ✅ work: **CONGRATULATIONS!** Your website is fully functional!

---

## 🎯 WHAT YOU CAN DO NOW

### As the Website Owner:
- Upload more games anytime
- Users can download your games
- Users can rate and review
- Users can share screenshots
- Everything is FREE (within limits)

### Share Your Website:
1. Copy your Vercel URL
2. Share on social media
3. Add to your game descriptions
4. Tell your friends!

---

## 📊 USAGE LIMITS (Free Tier)

**Vercel:**
- Unlimited bandwidth ✅
- 100GB storage
- Perfect for your needs!

**Supabase:**
- 500MB database
- 1GB file storage
- 2GB bandwidth per month
- Should handle thousands of users!

**Cloudinary:**
- 25GB bandwidth per month
- 25k transformations
- Good for hundreds of screenshots!

**GitHub Releases:**
- Unlimited storage ✅
- Generous bandwidth
- Perfect for APK hosting!

---

## 🆘 TROUBLESHOOTING

### Problem: Website doesn't load
**Solution:** 
- Check Vercel dashboard for errors
- Make sure environment variables are correct
- Try redeploying

### Problem: Can't upload games
**Solution:**
- Make sure you're signed in
- Check if GitHub release URL is correct
- Must be direct .apk download link

### Problem: Screenshot upload fails
**Solution:**
- Check Cloudinary cloud name is correct
- Make sure upload preset is "unsigned"
- Image should be under 10MB

### Problem: Ratings don't show
**Solution:**
- Make sure database SQL was run in Supabase
- Check Supabase API keys are correct
- Sign out and sign in again

---

## 🎨 CUSTOMIZATION IDEAS (Later)

Once everything works, you can customize:
- Change colors in `app/page.jsx`
- Change website name from "GAMEFORGE" to your brand
- Add more categories
- Add game tags
- Add leaderboards
- Add comments section

---

## 📞 NEED HELP?

If something doesn't work:
1. Read the error message carefully
2. Check if all API keys are correct
3. Make sure all accounts are verified
4. Try redeploying in Vercel

---

## 🎉 CONGRATULATIONS!

You now have a professional game distribution website that:
- ✅ Hosts unlimited games
- ✅ Allows user ratings and reviews
- ✅ Lets users share screenshots
- ✅ Has user authentication
- ✅ Looks professional and modern
- ✅ Is 100% FREE to run!

**Enjoy your new website! 🚀**
