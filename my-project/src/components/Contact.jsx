import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-100 text-gray-900 text-center">
      <h2 className="text-3xl font-bold">Contact Me</h2>
      <form className="max-w-md mx-auto mt-6 flex flex-col space-y-4">
        <input type="text" placeholder="Your Name" className="p-3 border rounded-lg" />
        <input type="email" placeholder="Your Email" className="p-3 border rounded-lg" />
        <textarea placeholder="Your Message" className="p-3 border rounded-lg"></textarea>
        <button className="px-6 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition">
          Send
        </button>
      </form>
    </section>
  );
}

