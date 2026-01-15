import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Header from './MyWebComponents/Header';
import Todo from './MyWebComponents/Todo';
import Footer from './MyWebComponents/Footer';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Header title = "My To Do List" searchBar= "true"/>
    <Todo/>
    <Footer/>
  </React.StrictMode>
);