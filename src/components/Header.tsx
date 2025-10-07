'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import NotificationPopup from './NotificationPopup';

const Header = () => {
  const [notificationOpen, setNotificationOpen] = useState(false);
  
  const toggleNotification = () => {
    setNotificationOpen(!notificationOpen);
  };
  
  return (
    <header className="px-5 py-3 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-center">
        <div className="flex items-center gap-5">
          <div className="text-2xl font-semibold" style={{color:'#7c3aed'}}>
            <Link href="/">TailorAlly</Link>
          </div>
        </div>
        <div className="text-gray-800 text-center">
          Welcome to <span className="font-semibold" style={{color:'#7c3aed'}}>Store Name</span> store
        </div>
        <div className="flex items-center gap-3 justify-self-end">
          <button
            onClick={toggleNotification}
            className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
          <Link href="/profile" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Link>
        </div>
      </div>

      <NotificationPopup
        isOpen={notificationOpen}
        onClose={() => setNotificationOpen(false)}
      />
    </header>
  );
};

export default Header;