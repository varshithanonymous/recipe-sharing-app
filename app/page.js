"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function HomePage() {
  return (
    <div className="bg-slate-900 text-white min-h-screen">
      {/* Navbar */}
      <nav className="fixed w-full top-0 bg-slate-800 bg-opacity-70 backdrop-blur-md z-50 shadow-lg flex justify-between items-center px-6 py-4">
        <div className="text-2xl font-bold">RecipeSphere</div>
        <ul className="flex space-x-6">
          <li><Link href="/">Home</Link></li>
          <li><Link href="#features">Features</Link></li>
          <li><Link href="#about">About</Link></li>
          <li><Link href="#pricing">Pricing</Link></li>
          <li><Link href="#contact">Contact</Link></li>
        </ul>
        <Link href="/login">
          <button className="bg-blue-600 px-4 py-2 rounded-lg text-white hover:bg-blue-500">Sign In</button>
        </Link>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1591951314140-7b6eef23edf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHwxfHxyZWNpcGUlMjBzaGFyaW5nJTIwYXBwfGVufDB8fHx8MTc2NTI2MjA4Nnww&ixlib=rb-4.1.0&q=80&w=1080)` }}>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900"></div>
        <div className="text-center z-10">
          <h1 className="text-5xl font-bold mb-4">Discover, Create, Inspire</h1>
          <p className="text-xl mb-6">Join the ultimate recipe-sharing community and bring your culinary adventures to life.</p>
          <div className="flex justify-center space-x-4">
            <Link href="/signup">
              <button className="bg-blue-600 px-6 py-3 rounded-lg text-white hover:bg-blue-500">Get Started</button>
            </Link>
            <Link href="#features">
              <button className="bg-slate-800 px-6 py-3 rounded-lg text-white hover:bg-slate-700">Learn More</button>
            </Link>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="py-16 px-8 bg-slate-800">
        <h2 className="text-4xl text-center font-bold mb-12">Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { feature: "Seamless Recipe Discovery", description: "Advanced search and filtering tools to find recipes tailored to your needs.", icon: "🔍" },
            { feature: "Video-Driven Cooking Instructions", description: "Interactive short-form videos that simplify complex recipes.", icon: "🎥" },
            { feature: "Personalized Recipe Collections", description: "Save, organize, and share your favorite recipes effortlessly.", icon: "🗂️" },
            { feature: "Recipe Sharing", description: "Showcase your culinary creations and inspire fellow food lovers.", icon: "🍴" },
            { feature: "User Interactions", description: "Engage with comments, likes, and community-driven discussions.", icon: "💬" },
            { feature: "Social Media Integration", description: "Expand your reach by sharing recipes directly on social platforms.", icon: "📱" },
            { feature: "Step-by-Step Guides", description: "Detailed instructions for a stress-free cooking experience.", icon: "📖" },
            { feature: "Meal Planning & Shopping Lists", description: "Plan meals ahead and generate grocery lists in-app.", icon: "🛒" },
          ].map(({ feature, description, icon }, i) => (
            <div key={i} className="bg-slate-700 p-6 rounded-lg shadow-md hover:bg-slate-600 transition">
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-8 bg-slate-900 flex flex-col lg:flex-row items-center">
        <div className="lg:w-1/2 mb-8 lg:mb-0">
          <img className="rounded-lg shadow-md" src="https://images.unsplash.com/photo-1586886802725-4b82dec7b2ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHwyfHxyZWNpcGUlMjBzaGFyaW5nJTIwYXBwfGVufDB8fHx8MTc2NTI2MjA4Nnww&ixlib=rb-4.1.0&q=80&w=1080" alt="About Us" />
        </div>
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-4xl font-bold mb-4">About RecipeSphere</h2>
          <p className="mb-6">At RecipeSphere, we aim to connect food enthusiasts from around the world. Discover recipes, share your dishes, and find inspiration in a thriving community of home chefs.</p>
          <div className="flex justify-center lg:justify-start space-x-6">
            <div className="text-blue-600 font-bold text-3xl">10,000+</div>
            <div>Recipes Shared</div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 px-8 bg-slate-800">
        <h2 className="text-4xl text-center font-bold mb-12">What Our Users Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { quote: "The video instructions are a game changer! I can follow recipes visually and feel confident while cooking.", avatar: "https://images.unsplash.com/photo-1623059265421-2dc2a04f10f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw2fHxyZWNpcGUlMjBzaGFyaW5nJTIwYXBwfGVufDB8fHx8MTc2NTI2MjA4Nnww&ixlib=rb-4.1.0&q=80&w=1080", name: "Jessica M.", role: "Home Chef" },
            { quote: "RecipeSphere has made meal planning effortless for me. I love the grocery list generator!", avatar: "https://images.unsplash.com/photo-1675365166072-b9c85b4b682b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw3fHxyZWNpcGUlMjBzaGFyaW5nJTIwYXBwfGVufDB8fHx8MTc2NTI2MjA4Nnww&ixlib=rb-4.1.0&q=80&w=1080", name: "Alex T.", role: "Meal Prep Enthusiast" },
            { quote: "This app connects me with fellow food lovers. Sharing recipes has never been so fun!", avatar: "https://images.unsplash.com/photo-1447078806655-40579c2520d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw4fHxyZWNpcGUlMjBzaGFyaW5nJTIwYXBwfGVufDB8fHx8MTc2NTI2MjA4Nnww&ixlib=rb-4.1.0&q=80&w=1080", name: "Marcus L.", role: "Professional Baker" },
          ].map(({ quote, avatar, name, role }, i) => (
            <div key={i} className="bg-slate-700 p-6 rounded-lg shadow-md">
              <img src={avatar} alt={name} className="w-16 h-16 rounded-full mb-4 mx-auto" />
              <p className="italic mb-2">“{quote}”</p>
              <h3 className="text-lg font-semibold">{name}</h3>
              <p className="text-sm opacity-75">{role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 px-8 bg-slate-900">
        <h2 className="text-4xl text-center font-bold mb-12">Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Starter", price: "$29", features: ["Access to basic features", "Save up to 50 recipes"] },
            { title: "Pro", price: "$99", features: ["Advanced search & filters", "Unlimited recipe saving", "Exclusive community access"] },
            { title: "Enterprise", price: "Custom", features: ["Custom integrations", "Dedicated support"] },
          ].map(({ title, price, features }, i) => (
            <div key={i} className="bg-slate-700 p-6 rounded-lg shadow-md hover:bg-slate-600 transition">
              <h3 className="text-xl font-semibold mb-4">{title}</h3>
              <div className="text-blue-600 text-3xl font-bold mb-4">{price}</div>
              <ul className="mb-4 space-y-2">
                {features.map((feature, j) => <li key={j}>• {feature}</li>)}
              </ul>
              <button className="bg-blue-600 px-4 py-2 rounded-lg text-white hover:bg-blue-500">Choose Plan</button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-8 bg-slate-800">
        <h2 className="text-4xl text-center font-bold mb-12">Contact Us</h2>
        <form className="max-w-2xl mx-auto space-y-4">
          <input type="text" placeholder="Name" className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg shadow-md" />
          <input type="email" placeholder="Email" className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg shadow-md" />
          <textarea placeholder="Message" className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg shadow-md"></textarea>
          <button className="bg-blue-600 px-4 py-2 rounded-lg text-white hover:bg-blue-500">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-900 text-center">
        <p>&copy; 2023 RecipeSphere. All rights reserved.</p>
      </footer>
    </div>
  );
}
