"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Left Section - Image with Branding */}
      <div className="flex-1 relative">
        <img
          src="https://images.unsplash.com/photo-1447078806655-40579c2520d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw4fHxyZWNpcGUlMjBzaGFyaW5nJTIwYXBwfGVufDB8fHx8MTc2NTI2MjA4Nnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Recipe Sharing Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80 mix-blend-multiply"></div>
        <div className="relative z-10 h-full flex flex-col justify-center items-start p-8 text-white">
          <h1 className="text-4xl font-bold">RecipeHub</h1>
          <p className="mt-2 text-lg">
            Share your favorite recipes with the world. Join our vibrant foodie
            community today!
          </p>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="flex-1 flex flex-col justify-center p-8 bg-white">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Welcome Back</h2>
        <form className="space-y-4">
          {/* Email Input */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              placeholder="you@example.com"
            />
          </div>

          {/* Password Input */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <div className="mt-1 relative">
              <input
                type={passwordVisible ? "text" : "password"}
                id="password"
                name="password"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setPasswordVisible(!passwordVisible)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm text-gray-500 focus:outline-none"
              >
                {passwordVisible ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md shadow hover:bg-indigo-700 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Log In
          </button>
        </form>

        {/* Social Buttons */}
        <div className="mt-6">
          <p className="text-sm text-gray-600 mb-4 text-center">
            Or sign in with
          </p>
          <div className="flex space-x-4 justify-center">
            <button className="flex items-center justify-center w-full max-w-[80px] py-2 bg-gray-100 hover:bg-gray-200 rounded-md shadow text-sm">
              <img
                src="/google-icon.svg"
                alt="Google"
                className="h-5 w-auto"
              />
            </button>
            <button className="flex items-center justify-center w-full max-w-[80px] py-2 bg-gray-100 hover:bg-gray-200 rounded-md shadow text-sm">
              <img
                src="/github-icon.svg"
                alt="GitHub"
                className="h-5 w-auto"
              />
            </button>
            <button className="flex items-center justify-center w-full max-w-[80px] py-2 bg-gray-100 hover:bg-gray-200 rounded-md shadow text-sm">
              <img
                src="/apple-icon.svg"
                alt="Apple"
                className="h-5 w-auto"
              />
            </button>
          </div>
        </div>

        {/* Sign Up Link */}
        <p className="mt-6 text-sm text-gray-600 text-center">
          Don't have an account?{" "}
          <Link href="/signup" className="text-indigo-600 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
