import './App.css';
import Navbar from './components/Navbar';
import About from './components/About';
import TextForm from './components/TextForm';
import React, { useState } from 'react';

import {
  BrowserRouter as Router,
  Routes, // Change from Switch to Routes
  Route,
} from "react-router-dom";

function App() {
    const [mode, setMode] = useState('light');
    
    // Toggle dark mode
    const toggleMode = () => {
        if (mode === 'light') {
            setMode('dark');
            document.body.style.backgroundColor = 'lightblue';
        } else {
            setMode('light');
            document.body.style.backgroundColor = 'darkblue';
        }
    }

    return (
        <>
            <Router>
                <Navbar title="Word Count" mode={mode} toggleMode={toggleMode} />
                <div className="container my-2">
                    <Routes> {/* Use Routes instead of Switch */}
                        <Route exact path="/about" element={<About />} /> {/* Use element prop */}
                        <Route  exact path="/" element={<TextForm heading="Enter the text and count words" mode={mode} />} /> {/* Use element prop */}
                    </Routes>
                </div>
            </Router>
        </>
    );
}

export default App;
