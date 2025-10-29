import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Guest from './pages/Guest';
import Registration from './pages/Regestration';
import './App.css';
import Login from './pages/Login';
import UserPage from './pages/UserPage';
import UserProfile from './pages/UserProfile';
import OrgRegistration from './pages/OrgRegestration';
import RedactPage from './pages/RedactPage';
import OrgProfile from './pages/OrgProfile';
import CreateEventPage from './pages/CreateEvent';
import Moder from './pages/Moder';

function App() {
  return (
    <BrowserRouter >
      <Routes>
        <Route path="/" element={<Guest/>} />
        <Route path="/Registration" element={<Registration/>} />
        <Route path="/Login" element={<Login/>} />
        <Route path="/main" element={<UserPage/>} />
        <Route path="/profile" element={<UserProfile/>} />
        <Route path="/orgRegestration" element={<OrgRegistration/>} />
        <Route path="/redact" element={<RedactPage/>} />
        <Route path="/orgProfile" element={<OrgProfile/>} />
        <Route path="/createEvent" element={<CreateEventPage/>} />
        <Route path="/moder" element = {<Moder/>}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;