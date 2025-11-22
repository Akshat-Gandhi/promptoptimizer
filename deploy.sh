#!/bin/bash

# Prompt Optimizer - GitHub & Vercel Deployment Script

echo "🚀 Prompt Optimizer Deployment Assistant"
echo "========================================"
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git repository already initialized"
fi

echo ""
echo "📝 Please provide your GitHub repository URL"
echo "Example: https://github.com/username/prompt-optimizer.git"
read -p "GitHub URL: " GITHUB_URL

if [ -z "$GITHUB_URL" ]; then
    echo "❌ No URL provided. Exiting."
    exit 1
fi

# Add remote if not exists
if git remote | grep -q "origin"; then
    echo "⚠️  Remote 'origin' already exists. Removing..."
    git remote remove origin
fi

echo "🔗 Adding remote origin..."
git remote add origin "$GITHUB_URL"
echo "✅ Remote added"

# Stage all files
echo ""
echo "📦 Staging files..."
git add .
echo "✅ Files staged"

# Commit
echo ""
read -p "Commit message (default: 'Initial commit: Complete Prompt Optimizer'): " COMMIT_MSG
COMMIT_MSG=${COMMIT_MSG:-"Initial commit: Complete Prompt Optimizer with FastAPI backend and modern UI"}

git commit -m "$COMMIT_MSG"
echo "✅ Changes committed"

# Set main branch
echo ""
echo "🌿 Setting main branch..."
git branch -M main
echo "✅ Main branch set"

# Push
echo ""
echo "⬆️  Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================" 
    echo "✅ Successfully pushed to GitHub!"
    echo "========================================" 
    echo ""
    echo "🎯 Next Steps:"
    echo ""
    echo "1. Go to https://vercel.com/new"
    echo "2. Click 'Import Git Repository'"
    echo "3. Select your repository: $GITHUB_URL"
    echo "4. Click 'Deploy' (Vercel will auto-detect vercel.json)"
    echo "5. Wait for deployment to complete"
    echo "6. Visit your live site!"
    echo ""
    echo "📚 For detailed instructions, see: DEPLOYMENT.md"
    echo ""
else
    echo ""
    echo "❌ Failed to push to GitHub"
    echo "Please check:"
    echo "  - GitHub repository exists"
    echo "  - You have push permissions"
    echo "  - GitHub credentials are configured"
    echo ""
    echo "Try manually:"
    echo "  git remote add origin $GITHUB_URL"
    echo "  git push -u origin main"
fi
