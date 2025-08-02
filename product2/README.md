# Product Management App

A React application demonstrating state management, component lifecycle, and interactive UI components with a product inventory system. Built with Vite for fast development.

## 🚀 Features

- **Product List Management**: Dynamic list of products with add/remove functionality
- **Interactive Counter**: Quantity counter with increment/decrement buttons
- **Component Lifecycle**: Demonstrates React useEffect hooks for component lifecycle events
- **State Management**: Complex state handling with multiple useState hooks
- **Real-time Updates**: Live updates to product quantities and availability
- **Modern React**: Built with React 19 and functional components using hooks

## 🛠️ Tech Stack

- **Frontend**: React 19.1.0
- **Build Tool**: Vite 7.0.4
- **Styling**: CSS
- **Code Quality**: ESLint with React-specific rules
- **Package Manager**: npm

## 📁 Project Structure

```
product2/
├── src/
│   ├── components/
│   │   ├── Product.jsx        # Individual product component
│   │   ├── ProductList.jsx    # Product list container
│   │   └── Counter.jsx        # Interactive counter component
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
   cd product2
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

- **React Hooks**: useState and useEffect for state and lifecycle management
- **Component Composition**: Modular component architecture
- **Event Handling**: User interactions and keyboard events
- **State Updates**: Complex state management patterns
- **Component Lifecycle**: Mount, update, and unmount phases
- **Props Passing**: Data flow between parent and child components
- **Dynamic Rendering**: Conditional rendering and list rendering

## 🔧 Key Components

### ProductList
- Manages the list of products
- Handles adding new products via keyboard input
- Controls product visibility

### Product
- Displays individual product information
- Integrates with Counter component for quantity management

### Counter
- Interactive quantity counter with +/- buttons
- Demonstrates component lifecycle with useEffect hooks
- Logs lifecycle events to console for learning purposes

## 💡 Features in Detail

- **Add Products**: Type product name and press Enter to add new products
- **Quantity Management**: Use counter buttons to adjust product quantities
- **Lifecycle Monitoring**: Check browser console for component lifecycle logs
- **State Persistence**: Product data maintained throughout user interactions

## 🔧 Development Notes

- Console logging is enabled for learning component lifecycle behavior
- Product data structure includes name, id, availability, and quantity
- Components are designed to be reusable and modular
- ESLint is configured for maintaining code quality

## 📄 License

This project is for educational purposes.
