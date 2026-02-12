# Porsche Cayman Experience

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

A premium 3D immersive experience showcasing the Porsche Cayman, built with React and Three.js. This application features dynamic 3D backgrounds, smooth scroll animations, and interactive specifications.

## ✨ Features

- **Immersive 3D Experience**: Powered by `@react-three/fiber` and `three.js`.
- **Dynamic Backgrounds**: Real-time 3D rendering that reacts to user interaction.
- **Smooth Animations**: Seamless transitions using `framer-motion`.
- **Modern UI**: Clean, premium aesthetic styled with Tailwind CSS (`lucide-react` for icons).
- **Responsive Design**: Optimized for various screen sizes.

## 🛠️ Tech Stack

- **Framework**: [Vite](https://vitejs.dev/) + [React](https://react.dev/)
- **3D Graphics**: [Three.js](https://threejs.org/) & [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

Follow these steps to run the application locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS recommended)
- [npm](https://www.npmjs.com/)
- [WSL] **MUST** always run and fine tune in WSL

### Installation

1.  Clone the repository (if applicable) or navigate to the project directory.
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the App

Start the development server:
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:3000` (or the port shown in your terminal).

## 📁 Project Structure

```
porsche-cayman-experience/
├── src/
│   ├── components/       # UI and 3D components
│   │   ├── DynamicBackground.tsx
│   │   ├── Hero.tsx
│   │   ├── InfoSection.tsx
│   │   ├── SpecsTable.tsx
│   │   └── Navigation.tsx
│   ├── constants.ts      # App data and configuration
│   ├── App.tsx          # Main application component
│   └── main.tsx         # Entry point
└── ...
```

## 📄 License

All concepts derived from official Porsche brochure material. This project is for educational and showcase purposes only.
