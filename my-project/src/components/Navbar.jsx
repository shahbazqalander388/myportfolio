import React from 'react';

export default function Navbar() {
  return (
    <nav className="fixed w-full bg-gray-900 text-white flex justify-between items-center px-6 py-4 shadow z-50">
      <h1 className="text-2xl font-bold">MyPortfolio</h1>
      <ul className="flex space-x-6">
        <li><a href="#about" className="hover:text-cyan-400">About</a></li>
        <li><a href="#projects" className="hover:text-cyan-400">Projects</a></li>
        <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>
      </ul>
    </nav>
  );
}
