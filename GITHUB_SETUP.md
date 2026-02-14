# GitHub Setup Guide

## Step-by-Step Instructions for Publishing Your Project

### Step 1: Create a GitHub Account
1. Go to [github.com](https://github.com)
2. Click "Sign up" if you don't have an account
3. Follow the registration process

---

### Step 2: Create a New Repository

1. **Click the "+" icon** in the top right corner
2. **Select "New repository"**
3. **Fill in repository details:**
   - **Repository name:** `task-management-app` (or your preferred name)
   - **Description:** "A responsive task management application built with vanilla JavaScript, HTML, and CSS"
   - **Visibility:** ✅ **Public** (required for assignment)
   - **Initialize:** ❌ **Do NOT** check "Add a README file" (we already have one)
4. **Click "Create repository"**

---

### Step 3: Upload Your Files to GitHub

#### Option A: Using GitHub Web Interface (Easiest)

1. **On your new repository page, click "uploading an existing file"**
2. **Drag and drop all your files:**
   - index.html
   - styles.css
   - app.js
   - README.md
   - TIME_LOG.md
   - LEARNING_STRATEGIES.md
   - .gitignore
3. **Add commit message:** "Initial commit - Task Management App"
4. **Click "Commit changes"**

#### Option B: Using Git Command Line

```powershell
# Navigate to your project folder
cd c:\task-management-app

# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit - Task Management App"

# Add your GitHub repository as remote (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/task-management-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

### Step 4: Enable GitHub Pages (Deploy Your App)

1. **Go to your repository on GitHub**
2. **Click "Settings"** tab
3. **Click "Pages"** in the left sidebar
4. **Under "Source":**
   - Select branch: **main**
   - Select folder: **/ (root)**
5. **Click "Save"**
6. **Wait 1-2 minutes** for deployment
7. **Your app will be live at:** `https://YOUR-USERNAME.github.io/task-management-app`

---

### Step 5: Verify Your Repository

Make sure your repository includes:
- ✅ All code files (index.html, styles.css, app.js)
- ✅ README.md with complete documentation
- ✅ TIME_LOG.md showing 20+ hours
- ✅ LEARNING_STRATEGIES.md with reflection
- ✅ Repository is PUBLIC
- ✅ Live demo link works on GitHub Pages

---

### Step 6: Get Your Repository URL

Your repository URL will be:
```
https://github.com/YOUR-USERNAME/task-management-app
```

**Include this URL in:**
- ✅ Your video description
- ✅ Your assignment submission
- ✅ Your Microsoft Teams post

---

## Troubleshooting

### Problem: Can't see files after upload
**Solution:** Refresh the page, files may take a moment to appear

### Problem: GitHub Pages not working
**Solution:** 
- Make sure repository is public
- Check that index.html is in the root folder (not in a subfolder)
- Wait 2-3 minutes for initial deployment
- Check Pages settings are correct

### Problem: App not working on GitHub Pages
**Solution:**
- Open browser console (F12) to check for errors
- Verify all file names match exactly (case-sensitive)
- Make sure styles.css and app.js are in the same folder as index.html

---

## Quick Command Reference

```powershell
# Check Git status
git status

# Add all changed files
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# View remote URL
git remote -v
```

---

## Need Help?

- GitHub Docs: https://docs.github.com
- Git Tutorial: https://git-scm.com/docs/gittutorial
- GitHub Pages: https://pages.github.com

---

**Last Updated:** February 14, 2026
