import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const Home = (props) => {
  return (
    <div>
      <h1>Hello, World! {props.name} {props.lastName}</h1>
      <Feature />
      <p>Welcome to my React application.</p>
    </div>
  );
};

const Feature = () => {
  return (
     <ul>
        <li>Feature 1</li>
        <li>Feature 2</li>
        <li>Feature 3</li>
      </ul>
  );
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <React.StrictMode>
  //   <App />
  // </React.StrictMode>
  <div>
    <Home name="Chirag" lastName="Kumar" />
    <Home name="Chaman" lastName="Kumar" />
    <Home name="Manas" />
    <Home name="Satyam" />
  </div>

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
