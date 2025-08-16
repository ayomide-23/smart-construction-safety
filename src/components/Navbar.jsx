import React, { useState } from "react";

export default function Navbar({ onSidebarToggle }) {
  const [dropdown, setDropdown] = useState(false);

  return (
    <header className="fixed top-0 left-0 md:left-64 w-full md:w-[calc(100%-16rem)] h-20 flex items-center justify-between bg-white px-4 md:px-8 shadow-sm border-b border-gray-200 z-30">
      <div className="flex items-center space-x-4">
        <button
          className="text-blue-600 focus:outline-none md:hidden"
          aria-label="Open sidebar"
          onClick={onSidebarToggle}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Middle Section: Search */}
      <div className="flex-1 max-w-md mx-4 md:mx-8">
        <form className="relative">
          <input
            type="text"
            className="block  pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:border-blue-500 text-sm"
            placeholder="Search"
          />
          <span className="absolute left-3 top-2.5 text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-2-2" />
            </svg>
          </span>
        </form>
      </div>

      {/* Right Section: Notification & Profile*/}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Notification Bell */}
        <button
          className="relative text-gray-500 hover:text-blue-600 focus:outline-none"
          aria-label="Notifications"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405C18.21 14.79 18 14.42 18 14V11c0-3.07-1.64-5.64-4.5-6.32V4a1.5 1.5 0 00-3 0v.68C5.64 5.36 4 7.92 4 11v3c0 .42-.21.79-.595 1.595L2 17h5m7 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 px-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">3</span>
        </button>
        
        {/* Profile dropdown */}
        <div className="relative">
          <button
            className="flex items-center space-x-2 focus:outline-none"
            id="user-menu"
            aria-label="Open user menu"
            onClick={() => setDropdown((d) => !d)}
          >
            <img
              src="https://plus.unsplash.com/premium_photo-1681823917422-e9cc164d0abb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="profile"
              className="w-9 h-9 rounded-full border-2"
            />
            <span className="hidden md:inline text-gray-700 font-semibold text-sm">Inspector</span>
            <svg className="w-4 h-4 text-gray-400 hidden md:inline" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {/* Dropdown menu */}
          {dropdown && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-100 rounded-md shadow-lg py-2 z-50">
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50">Profile</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50">Settings</a>
              <div className="border-t my-1"></div>
              <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-red-50">Logout</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}