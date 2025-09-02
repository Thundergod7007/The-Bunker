// App.tsx
import React from 'react';
import { Link, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SignIn from './pages/SignIn';
import Home from './pages/Home';


const App: React.FC = () => {
    return (
        <Router>
            <nav className='bg-background p-5 fixed top-0 z-10 w-full b-'>
                <Link to="/">Home</Link> | <Link to="/SignIn">SignIn/Log in</Link> | <Link to="/Home">HQ</Link>
            </nav>
            <Routes>
                <Route index path="/" element={<LandingPage />} />
                <Route path="/SignIn" element={<SignIn />} />
                <Route path="/Home" element={<Home />} />
            </Routes>
        </Router>
    );
};

export default App;
