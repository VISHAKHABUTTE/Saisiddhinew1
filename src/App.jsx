import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Branch from "./pages/Branch";
import Deposit from "./pages/Deposit";
import Download from "./pages/Download";
import Gallery from "./pages/Gallery";
import Loan from "./pages/Loan"
import SmsBanking from "./pages/SmsBanking"

function App() {

return (

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>} />

<Route path="/about" element={<About/>} />

<Route path="/contact" element={<Contact/>} />

<Route path="/branch" element={<Branch/>} />

<Route path="/deposit" element={<Deposit/>} />

<Route path="/download" element={<Download/>} />

<Route path="/gallery" element={<Gallery/>} />

<Route path="/loan" element={<Loan/>} />

<Route path="/sms" element={<SmsBanking/>} />

</Routes>

<Footer/>

</BrowserRouter>

);

}

export default App;