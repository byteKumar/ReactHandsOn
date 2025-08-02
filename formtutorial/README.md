# Form Tutorial

A React application demonstrating form handling with sign-in and sign-up functionality using Vite as the build tool.

## 🚀 Features

- **Sign In Component**: User authentication form with username and password fields
- **Sign Up Component**: User registration form
- **Modern React**: Built with React 19 and functional components using hooks
- **Fast Development**: Powered by Vite for lightning-fast development experience
- **ESLint Integration**: Code quality and consistency with ESLint configuration

## 🛠️ Tech Stack

- **Frontend**: React 19.1.0
- **Build Tool**: Vite 7.0.4
- **Styling**: CSS
- **Code Quality**: ESLint with React-specific rules
- **Package Manager**: npm

## 📁 Project Structure

```
formtutorial/
├── src/
│   ├── components/
│   │   ├── SignIn.jsx        # Sign-in form component
│   │   └── SignUp.jsx        # Sign-up form component
│   ├── App.jsx               # Main application component
│   ├── main.jsx              # Application entry point
│   ├── App.css               # Application styles
│   └── index.css             # Global styles
├── public/                   # Static assets
├── package.json              # Project dependencies and scripts
├── vite.config.js           # Vite configuration
└── eslint.config.js         # ESLint configuration
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd formtutorial
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality checks

## 📚 Learning Objectives

This project demonstrates:

- React functional components and hooks
- Form handling in React
- State management with `useState`
- Event handling
- Component composition
- Modern JavaScript (ES6+)
- Vite build tool usage

## 🔧 Development Notes

- The project uses React 19 with the latest features
- Form validation and submission logic can be extended
- Components are designed to be reusable and modular
- ESLint is configured for maintaining code quality

## 📄 License

This project is for educational purposes.

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
