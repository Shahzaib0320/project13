'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-50 to-white flex items-center px-8 py-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-5xl font-bold text-gray-800 leading-tight mb-4">
            Empower Your Workflow with <span className="text-blue-600">NovaDesk</span>
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            Smart solutions for modern teams. Boost productivity like never before.
          </p>
          <div className="space-x-4">
            <Link href="/about" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Learn More
            </Link>
            <Link href="/contact" className="px-6 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50">
              Contact Us
            </Link>
          </div>
        </div>
        <div>
          <Image
            src="/product1.webp"
            alt="Teamwork"
            width={600}
            height={400}
            className="rounded-xl shadow-xl"
          />
        </div>
      </div>
    </main>
  );
};

export default Home;
