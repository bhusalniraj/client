import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer.jsx";
import Home from "./page/user/Home.jsx";
import Contact from "./page/user/Contact.jsx";
import Sale from "./page/user/Sale.jsx";
import AdminHome from "./page/admin/AdminHome.jsx";
import PageNotFound from "./components/PageNotFound.jsx"
import Laptop from "./page/Laptop.jsx";
import Mobile from "./page/Mobile.jsx";
import Ipad from "./page/Ipad.jsx";
import Blogs from "./page/Blogs.jsx";
import Cart from "./page/Cart.jsx";
import Login from './page/user/Login.jsx'
import Signup from "./page/user/Signup.jsx";
import { ThemeProvider } from "./content/DarkLightMode.jsx";


export default function App() {
  return (
   < ThemeProvider>
    <BrowserRouter>
      <Navbar />
      <Routes>
         <Route path="/" element={<Home/>} />
         <Route path="/contact" element={<Contact/>} />
         <Route path="/sale" element={<Sale/>} />
         <Route path="/laptop" element={<Laptop />} />
         <Route path="/mobile" element={<Mobile />} />
         <Route path="/ipad" element={<Ipad />} />
         <Route path="/blogs" element={<Blogs />} />
         <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<PageNotFound />} />
        <Route path="/register" element={<Signup />} />
         
        
      </Routes>
      <Footer/>
    </BrowserRouter>
    </ThemeProvider>
  );
}
