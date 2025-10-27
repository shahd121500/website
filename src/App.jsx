import Header from "./components/header/header";
import Main from "./components/home/main";   
import Footer from "./components/footer";
import Home from "./components/home/Home";
import { Route,  Routes } from "react-router-dom";
import Learn from "./components/home/Learn";
import Login from "./components/login/login";
import About from "./components/home/about";  
import Dashboard from "./components/home/dashbord";
import Join from "./components/Join.jsx/join";

export default function App() {
  return (
    <>
      <Header />
      <Footer />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/learn" element={<Learn />} />
        
        <Route path="/about" element={<About />} />
        <Route path="/join" element={<Join />} />
       <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
   
    </>
  );
}
