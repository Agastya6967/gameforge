# 🚀 QUICK REFERENCE GUIDE

## Common Tasks After Setup

### 🎮 How to Upload a New Game

1. Create a GitHub Release:
   - Go to your repo → Releases → Create new release
   - Tag: `v1.1`, `v1.2`, etc. (increment version)
   - Upload your APK file
   - Publish release

2. Copy the APK download URL:
   - Right-click APK → Copy link address

3. Add to website:
   - Go to your website
   - Sign in
   - Click "UPLOAD GAME"
   - Fill form with APK URL
   - Submit

---

### 🔄 How to Update Your Website

If you make changes to the code:

```bash
# In your game-website folder:
git add .
git commit -m "Updated features"
git push
```

Vercel will automatically redeploy!

---

### 🔑 How to Change Environment Variables

1. Go to Vercel Dashboard
2. Select your project
3. Go to "Settings" → "Environment Variables"
4. Edit or add new variables
5. Redeploy the project

---

### 👥 How to Make Another User an Admin

Currently, all logged-in users can upload games. To restrict this:

1. Go to Supabase → SQL Editor
2. Run:
```sql
-- Create admins table
CREATE TABLE admins (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id)
);

-- Add yourself as admin (replace with your user ID)
INSERT INTO admins (user_id) VALUES ('your-user-id-here');
```

3. Update the upload game policy in `UploadGameModal.jsx`

---

### 📊 How to See Your Stats

**Supabase Dashboard:**
- Database → Tables → View all data
- See games, ratings, screenshots

**Analytics (Free):**
1. Add Vercel Analytics:
   - Vercel Dashboard → Analytics → Enable
2. Or use Google Analytics (free)

---

### 🎨 How to Customize Colors

Edit `app/page.jsx` and change:
- `from-purple-600 to-cyan-600` → Your gradient
- `bg-slate-900` → Your background color
- `border-purple-500` → Your accent color

Use Tailwind color names: blue, red, green, etc.

---

### 💾 How to Backup Your Database

1. Go to Supabase Dashboard
2. Database → Backups
3. Click "Start a backup"
4. Download when complete

---

### 🐛 How to Check Errors

**Vercel Logs:**
1. Vercel Dashboard → Your project
2. Click on latest deployment
3. View "Build Logs" and "Runtime Logs"

**Supabase Logs:**
1. Supabase Dashboard → Logs
2. Check API logs for errors

---

### 📱 How to Add More Categories

1. Edit `app/page.jsx`
2. Find: `const categories = ['all', 'action', ...]`
3. Add your category: `'racing', 'rpg', etc.`
4. Save and push to GitHub

---

### 🔒 How to Enable/Disable Features

**Disable Screenshot Upload:**
- In `GameCard.jsx`, remove the "Share" button

**Disable Ratings:**
- In `GameCard.jsx`, remove the "Rate" button

**Require Login to Download:**
- In `GameCard.jsx`, add: `if (!user) return alert('Sign in to download');`

---

### 📈 How to Increase Free Limits

**If you hit Cloudinary limits:**
- Create another Cloudinary account
- Or upgrade to paid plan ($0.99/mo)

**If you hit Supabase limits:**
- Optimize images (compress before upload)
- Or upgrade to Pro ($25/mo)

**GitHub has no real limits for this use case!**

---

### 🌐 How to Use Custom Domain

1. Buy a domain (Namecheap, GoDaddy, etc.)
2. In Vercel → Settings → Domains
3. Add your domain
4. Follow DNS setup instructions
5. Wait for verification (can take 24 hours)

---

### 🔐 How to Reset Your Database

**⚠️ WARNING: This deletes ALL data!**

1. Supabase → SQL Editor
2. Run:
```sql
TRUNCATE games CASCADE;
TRUNCATE ratings CASCADE;
TRUNCATE screenshots CASCADE;
```

---

### 💡 Pro Tips

1. **Test on mobile** - Most users will use phones!
2. **Compress APK files** - Smaller = faster downloads
3. **Use good game icons** - They attract more users
4. **Write good descriptions** - Help users find your games
5. **Encourage ratings** - Higher ratings = more downloads
6. **Share on social media** - Twitter, Reddit, Discord
7. **Keep games updated** - Upload new versions regularly

---

### 📞 Quick Links

- **Your Website**: https://your-project.vercel.app
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Supabase Dashboard**: https://app.supabase.com
- **Cloudinary Dashboard**: https://cloudinary.com/console
- **GitHub Repo**: https://github.com/your-username/gameforge

---

### ✅ Maintenance Checklist (Monthly)

- [ ] Check Supabase database size (Settings → Usage)
- [ ] Check Cloudinary bandwidth (Dashboard)
- [ ] Check Vercel bandwidth (Analytics)
- [ ] Backup database
- [ ] Update dependencies: `npm update`
- [ ] Check for Supabase/Vercel announcements
- [ ] Review user feedback/ratings

---

**Remember**: All these services have free tiers that are MORE than enough for most indie game developers!
