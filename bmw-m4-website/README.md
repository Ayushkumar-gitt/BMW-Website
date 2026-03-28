# BMW M4 Website

A modern, interactive website showcasing the BMW M4 with a stunning 3D model viewer built with React, Three.js, and Tailwind CSS.

## ✨ Features

- **Interactive 3D Model Viewer** - Fully interactive BMW M4 model with orbit controls, zoom, and pan
- **Advanced Lighting System** - Multiple light sources including spotlights, directional, and ambient lighting
- **Modern Dark Theme** - Sleek BMW-branded color scheme with blue accents
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- **Multi-Page Navigation** - Home, About, Gallery, and Contact pages with smooth routing
- **Smooth Animations** - Framer Motion powered transitions and scroll animations
- **Contact Form** - Functional contact form with validation
- **Gallery with Lightbox** - Image gallery with filtering and full-screen viewing

## 🚀 Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **3D Rendering**: Three.js with React Three Fiber
- **3D Utilities**: @react-three/drei
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Animations**: Framer Motion

## 🛠️ Installation

1. **Navigate to the project directory**
   ```bash
   cd bmw-m4-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🎮 Usage

### Development Mode
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
bmw-m4-website/
├── public/models/          # 3D model assets (scene.gltf, scene.bin, textures/)
├── src/
│   ├── components/         # React components (Navbar, Footer, Hero3DModel)
│   ├── pages/             # Page components (Home, About, Gallery, Contact)
│   ├── App.jsx            # Main app with routing
│   └── index.css          # Global styles with Tailwind
└── README.md
```

## 🎨 Key Features

### Hero 3D Model
- Interactive BMW M4 model with orbit controls
- Auto-rotate, zoom, and pan functionality
- Advanced lighting (ambient, directional, spotlights)
- Contact shadows and environment mapping

### Pages
- **Home**: 3D hero section, features, performance stats, CTA
- **About**: Technical specs, key features, brand story
- **Gallery**: Image grid with filtering and lightbox
- **Contact**: Form with validation, contact info, social links

## 🐛 Troubleshooting

- Ensure `scene.gltf`, `scene.bin`, and `textures/` are in `public/models/`
- Node.js version 16 or higher required
- Check browser console for 3D model loading errors

---

**Built with ❤️ for BMW M4 enthusiasts**