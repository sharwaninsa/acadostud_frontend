import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { Router, Routes, Route } from "react-router-dom";

export default function App(){
  return (
    // <Router>
      <Routes>
        <Route path="/" element={<div><Navbar /><h1>Welcome to Home Page</h1><Footer /></div>}></Route>

        <Route path="*" element={<div><Navbar /><h1>Oops! Looks like you have lost somewhere.</h1><Footer /></div>}></Route>
      
        <Route path="/dashboard" element={<div><Navbar /><h1>Welcome to Dashboard Page</h1><Footer /></div>}></Route>
      </Routes>
    // </Router>
  )
}