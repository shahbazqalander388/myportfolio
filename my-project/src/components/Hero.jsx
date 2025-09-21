import React from 'react';
export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <h2 className="text-4xl md:text-6xl font-extrabold">Hi, I'm Shahbaz 👋</h2>
      <p className="mt-4 text-lg text-gray-300">Front-End Developer | React Enthusiast</p>
      <a
        href="#projects"
        className="mt-6 px-6 py-3 bg-cyan-500 text-white rounded-xl hover:bg-cyan-600 transition"
      >
        View My Work
      </a>
    </section>
  );
}
