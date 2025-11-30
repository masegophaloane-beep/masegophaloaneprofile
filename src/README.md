# Masego Phaloane - Portfolio Website

A dark-themed portfolio website featuring a design showcase with orange/red gradient effects.

## 🚀 Quick Deployment to Vercel

### Option 1: Deploy with Vercel CLI (Recommended)

1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```

2. Navigate to your project directory and run:
   ```bash
   vercel
   ```

3. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? Press enter (or choose a custom name)
   - Directory? `./` (press enter)
   - Want to override settings? **N**

4. Your site will be deployed! You'll get a URL like: `https://your-project.vercel.app`

### Option 2: Deploy via GitHub

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the settings
6. Click "Deploy"

## 🛠️ Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## 🎨 Features

- **Dark Theme** with orange/red gradient effects
- **Responsive Design** for all devices
- **Multi-page Navigation** with React Router
- **Project Case Studies** with detailed sections
- **Interactive Elements** and smooth scrolling
- **Contact Information** display

## 📄 Project Structure

```
/
├── App.tsx                      # Main routing component
├── components/
│   ├── LandingPage.tsx         # Home page
│   ├── ProjectPage.tsx         # Generic project template
│   ├── Project1Page.tsx        # Educational App case study
│   ├── Project2Page.tsx        # Health & Wellness case study
│   └── Project3Page.tsx        # E-commerce case study
├── styles/
│   └── globals.css             # Global styles and Tailwind config
├── index.html                  # HTML entry point
├── main.jsx                    # React entry point
└── vercel.json                 # Vercel configuration

```

## 🌐 Environment

- **Framework**: React 18
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS v4
- **Build Tool**: Vite
- **Icons**: Lucide React

## 📝 License

All rights reserved © Masego Phaloane
