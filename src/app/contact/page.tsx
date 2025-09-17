'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Contact = () => {
  return (
    <main className="relative min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="bg-white p-10 rounded-lg shadow-xl w-full max-w-lg z-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Contact NovaDesk</h1>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Message</label>
            <textarea className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500" />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Send
          </button>
        </form>
        <Link href="/" className="block mt-6 text-blue-500 hover:underline">← Back to Home</Link>
      </div>

      <Image
        src="/contact.jpg"
        alt="Contact"
        width={250}
        height={250}
        className="absolute bottom-4 right-4 opacity-60 rounded-full shadow-lg"
      />
    </main>
  );
};

export default Contact;
