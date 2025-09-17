'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const About = () => {
  return (
    <main className="min-h-screen bg-white flex flex-col md:flex-row items-center p-10 gap-10">
      <div className="md:w-1/2 order-2 md:order-1">
        <Image
          src="/shahzaib.jpg"
          alt="Our Team"
          width={500}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
      <div className="md:w-1/2 order-1 md:order-2">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Who We Are</h2>
        <p className="text-gray-600 mb-4">
          NovaDesk is a forward-thinking digital solutions company dedicated to streamlining your team's collaboration.
        </p>
        <p className="text-gray-600">
          Founded in 2022, we have helped 100+ businesses scale effectively through our modern tools and strategies.
        </p>
        <Link href="/" className="mt-6 inline-block text-blue-500 hover:underline">← Back to Home</Link>
      </div>
    </main>
  );
};

export default About;
