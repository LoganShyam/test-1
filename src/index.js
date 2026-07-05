import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import Ilayaraja from './Ilayaraja';
import reportWebVitals from './reportWebVitals';
// import Class from './Class';
// import Recipe from './Recipe';
import Property from './Property';
import Garage from './Garage';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <Ilayaraja /> */}
    {/* <Class/> */}
    {/* <Recipe/> */}
   
    <Garage/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
