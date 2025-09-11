import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className="w-full bg-sky-700 text-white py-3 px-8 absolute bottom-0">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo and About */}
        <div>
          <h2 className="flex items-center text-2xl font-bold mb-2">
            <span className="mr-2"><i class="fa-solid fa-truck-ramp-box me-1"></i></span>Sleek Buy
            </h2>
          <p className="text-sm leading-relaxed">
            Designed and brought to you with passion by the Sleek Buy team, with love for every iPhone enthusiast. All code is licensed under Sleek Buy, and product info is shared with care. Currently running version 1.0.0. <br />
            
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/">Landing Page</Link></li>
            <li><Link to="/home">Home Page</Link></li>
            <li><Link to="/history">Watch History Page</Link></li>
          </ul>
        </div>

        {/* Guides */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Guides</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#">React</a></li>
            <li><a href="#">React Bootstrap</a></li>
            <li><a href="#">React Router</a></li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact Us</h3>
          <div className="flex items-center">
            <input
              type="email"
              placeholder="Enter your email here"
              className="p-2 rounded-l-md w-full text-slate-800 bg-white"
            />
            <button className="bg-white text-slate-600 px-3 py-2 rounded-r-md">➔</button>
          </div>
          <div className="flex space-x-4 mt-4 text-2xl">
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-linkedin"></i></a>
            <a href="#"><i className="fab fa-github"></i></a>
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="text-center text-sm mt-10 border-t border-slate-400 pt-4">
       Copyright © 2025 Sleek Buy Inc. All rights reserved.
      </div>
    </div>
  )
}

export default Footer
