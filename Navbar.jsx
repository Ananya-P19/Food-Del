import React, { useState } from 'react'
import './Navbar.css'
import { ShoppingCart, Search, User, Menu } from 'lucide-react';
import { assets } from '../../assets/assets' 

// const Navbar = () => {
//   return (
//     <div className='navbar'>
//       <h1>Welcome to Apx Food Del</h1>
//       <div className="nav-icons">
//         <Search color="black" size={24} />
//         <ShoppingCart color="black" size={24} />
//       </div>
//     </div>
//   )
// }

// export default Navbar
const Navbar = () => {

  const [menu, setMenu] = useState("Home");

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <img src={assets.logo} alt="Logo" className='logoAssets' />
        Food<span>Del</span>
      </div>
      
      <ul className="nav-menu">
        <li className={menu === "Home"?"active":""}>Home</li>
        <li className={menu === "Menu"?"active":""}>Menu</li>
        <li className={menu === "mobile-app"?"active":""}>Mobile App</li>
        <li className={menu === "contact-us"?"active":""}>Contact Us</li>
      </ul>

      <div className="nav-right">
        <Search className="nav-icon" />
        <div className="navbar-cart-icon">
          <ShoppingCart className="nav-icon" />
          <div className="dot"></div> {/* This is the red notification dot */}
        </div>
        <button>Sign In</button>
      </div>
    </nav>
  );
};

export default Navbar
