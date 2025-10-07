import { useState } from 'react';
import Link from 'next/link';

type Tab = {
  id: string;
  label: string;
  href: string;
};

const tabs: Tab[] = [
  { id: 'collections', label: 'Collections', href: '#collections' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'location', label: 'Location', href: '#location' },
];

const NavigationTabs = () => {
  const [activeTab, setActiveTab] = useState('collections');

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex min-w-max">
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            href={tab.href}
            className={`px-4 py-2 text-sm font-medium rounded-full ${activeTab === tab.id
              ? 'bg-purple-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              } transition-colors duration-200 mx-0.5`}
            onClick={(e) => {
              e.preventDefault();
              setActiveTab(tab.id);
              // Smooth scroll to the section
              const element = document.getElementById(tab.id);
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NavigationTabs;