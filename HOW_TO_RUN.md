# How to Run This Project

This is a React application built with Vite, converted from TypeScript to JavaScript/JSX.

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 18.x or higher recommended)
- **npm** (comes with Node.js) or **pnpm** or **yarn**

## Installation

1. **Clone or download the project** (if you haven't already)

2. **Navigate to the project directory:**
   ```bash
   cd Syntiarodesign-main
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```
   
   Or if you're using pnpm:
   ```bash
   pnpm install
   ```
   
   Or if you're using yarn:
   ```bash
   yarn install
   ```

## Running the Project

### Development Mode

To run the project in development mode with hot reload:

```bash
npm run dev
```

Or:
```bash
pnpm dev
```

Or:
```bash
yarn dev
```

The application will start and be available at:
- **Local:** http://localhost:5173/
- Open your browser and navigate to this URL

### Building for Production

To create a production build:

```bash
npm run build
```

This will create an optimized production build in the `dist` folder.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
Syntiarodesign-main/
├── src/
│   ├── app/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React contexts (Theme, etc.)
│   │   ├── pages/          # Page components
│   │   └── utils/          # Utility functions
│   ├── assets/             # Images and static assets
│   ├── styles/             # CSS files
│   └── main.jsx            # Application entry point
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
└── package.json            # Project dependencies

```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Technologies Used

- **React 18.3.1** - UI library
- **Vite 6.3.5** - Build tool and dev server
- **Tailwind CSS 4.1.12** - Utility-first CSS framework
- **Motion (Framer Motion)** - Animation library
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library
- **Sonner** - Toast notifications
- **React Hook Form** - Form handling
- **Date-fns** - Date utility library

## Features

- 🎨 Modern UI with Tailwind CSS
- 🌓 Dark/Light theme support
- 📱 Fully responsive design
- ♿ Accessible components (Radix UI)
- 🎭 Smooth animations (Motion)
- 📝 Form validation
- 🔔 Toast notifications
- 🎯 Multiple pages (Home, About, Products, Services, Career, Innovation)

## Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port (5174, 5175, etc.). Check the terminal output for the actual URL.

### Dependencies Installation Issues

If you encounter issues during installation:

1. Delete `node_modules` folder and `package-lock.json` (or `pnpm-lock.yaml` / `yarn.lock`)
2. Clear npm cache: `npm cache clean --force`
3. Reinstall: `npm install`

### White Screen or Errors

If you see a white screen:

1. Open browser DevTools (F12)
2. Check the Console tab for errors
3. Make sure all dependencies are installed
4. Try clearing browser cache and hard refresh (Ctrl+Shift+R)

## Browser Support

This application works best on modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Development Notes

- The project uses **JavaScript/JSX** (converted from TypeScript)
- Hot Module Replacement (HMR) is enabled for fast development
- All components are functional components using React Hooks
- Styling is done with Tailwind CSS utility classes

## Contact & Support

For issues or questions about this project, please refer to the project documentation or contact the development team.

---

**Happy Coding! 🚀**
