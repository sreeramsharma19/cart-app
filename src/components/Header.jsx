import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav className='flex justify-between w-full p-5 text-xl bg-sky-800 text-white fixed'>
      <Link to={'/'}>
        <i className="fa-solid fa-truck-fast me-1"></i>
        <span>Sleek Buy</span>
      </Link>
      <ul className='flex'>
        <li className='px-5'>
          <Link to={'/wishlist'}>
            <i className="fa-solid fa-heart me-1"></i>
            Wishlist
            <span className='ms-1 p-1 rounded-full bg-zinc-700'>10</span>
          </Link>
        </li>
        <li className='px-5'>
          <Link to={'/cart'}>
            <i className="fa-solid fa-cart-shopping me-1"></i>
            Cart
            <span className='ms-1 p-1 rounded-full bg-zinc-700'>20</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Header;
