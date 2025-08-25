import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from './Pages/Footer/Footer';
import Header from './Pages/Header/Header';
import Menu from './Pages/Menu/Menu';
import Home from './Pages/Home/Home';
import Contact from "./Pages/Contact/Contact";
import About from "./Pages/About/About"; 
import Shop from "./Pages/Shop/Shop"; 
import Wishlist from "./Pages/Wishlist/Wishlist"; 
import SingleProduct from "./Pages/SingleProduct/SingleProduct"
import Cart from "./Pages/Cart/Cart";
import Checkout from "./Pages/Checkout/Checkout";
import Blog from "./Pages/Blog/Blog";
import Readmore from "./Pages/Readmore/Readmore";

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Menu />
        <Routes>
          <Route path="/" element={<Home />} />
           <Route path="/Contact" element={<Contact />} />
            <Route path="/About" element={<About/>} />
            <Route path="/Shop" element={<Shop/>} />
            <Route path="/Wishlist" element={<Wishlist/>} />
            <Route path="/SingleProduct" element={<SingleProduct/>} />
            <Route path="/Cart" element={<Cart/>} />
            <Route path="/Checkout" element={<Checkout/>} />
            <Route path="/Blog" element={<Blog/>} />
            <Route path="/Readmore" element={<Readmore/>} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
