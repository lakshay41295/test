# Portfolio Website

A modern, responsive portfolio website built with React and Vite, showcasing web development skills and projects. Optimized for deployment on Vercel.

## Features

- 🎨 Modern and responsive design
- ⚡ Fast performance with Vite
- 📱 Mobile-friendly interface
- 🎯 Smooth scrolling navigation
- 💼 Project showcase section
- 📧 Contact form
- 🚀 Ready for Vercel deployment

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3 with modern features
- **Icons**: React Icons
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd /path/to/portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Deployment on Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI globally:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

### Option 2: Deploy via GitHub

1. Push your code to a GitHub repository

2. Go to [Vercel](https://vercel.com) and sign in

3. Click "New Project" and import your repository

4. Vercel will automatically detect Vite and configure the build settings

5. Click "Deploy"

The site will be live in minutes!

## Customization

### Update Personal Information

1. **Hero Section**: Edit `src/components/Hero.jsx`
   - Update name, title, and description
   - Update social media links

2. **About Section**: Edit `src/components/About.jsx`
   - Update bio and statistics

3. **Skills Section**: Edit `src/components/Skills.jsx`
   - Add or modify skills and proficiency levels

4. **Projects Section**: Edit `src/components/Projects.jsx`
   - Update project details, links, and descriptions

5. **Contact Section**: Edit `src/components/Contact.jsx`
   - Update contact information (email, phone, location)
   - Connect form to your backend/email service

### Styling

- Main color scheme is defined in `src/index.css` using CSS variables
- Each component has its own CSS file for component-specific styles
- Modify colors, fonts, and spacing to match your brand

## Project Structure

```
portfolio-website/
├── public/
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## License

This project is open source and available under the MIT License.

## Contact

Feel free to reach out if you have any questions or suggestions!

