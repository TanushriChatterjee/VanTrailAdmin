import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Router } from 'react-router-dom';
import Login from './pages/logiin';
import Dashboard from './pages/dashboard';
import Users from './pages/users/user';
import Trails from './pages/trails/trails';
import CreateTrails from './pages/trails/createTrials';
import CreateUser from './pages/users/createUser';
import EditTrails from './pages/trails/editTrails';
import ProfilePage from './pages/profile';
import EditUser from './pages/users/editUser';
import { UserProvider } from './context/userContex';
import Rating_Review from './pages/ratings/rating';
import CreateTerms from './pages/terms/createTerms';
import CreatePrivacy from './pages/privacy/createPrivacy';
import TermsPage from './pages/terms/Terms';
import PrivacyPage from './pages/privacy/privacy';
import ContactUs from './pages/contactUs';
import Report from './pages/report/report';

function App() {
  return (
    <>
     <UserProvider>
     <BrowserRouter>
     <Routes>
     <Route exact path="/" element={<Navigate to="/login" />} />
     <Route exact path="/login" element={<Login/>} /> 
     <Route exact path="/dashboard" element={<Dashboard/>} />
     <Route exact path="/users" element={<Users/>} /> 
     <Route exact path="/trails" element={<Trails/>} /> 
     <Route exact path="/create-users" element={<CreateUser/>} /> 
     <Route exact path="create-trails" element={<CreateTrails/>} /> 
     <Route exact path="/edit-trail/:trailId" element={<EditTrails/>} /> 
     <Route exact path="/profile" element={<ProfilePage/>} /> 
     <Route exact path="/reviews/:id" element={<Rating_Review/>} /> 
     <Route exact path="/create-terms" element={<CreateTerms/>} /> 
     <Route exact path="/terms" element={<TermsPage/>} /> 
     <Route exact path="/privacy" element={<PrivacyPage/>} /> 
     <Route exact path="/create-privacy" element={<CreatePrivacy/>} /> 
     <Route exact path="/contact-us" element={<ContactUs/>} /> 
     <Route exact path="/edit-user/:userId" element={<EditUser/>} /> 
     <Route exact path="/report" element={<Report/>} /> 
     </Routes>
     </BrowserRouter>
     </UserProvider>
    </>
  )
}

export default App
