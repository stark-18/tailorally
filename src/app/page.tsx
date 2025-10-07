'use client';

import Header from '@/components/Header';
import TailorProfile from '@/components/TailorProfile';
import NavigationTabs from '@/components/NavigationTabs';
import CollectionsGrid from '@/components/CollectionsGrid';
import AppointmentBooking from '@/components/AppointmentBooking';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 gap-6">
          {/* Tailor info full width */}
          <div>
            <TailorProfile />
          </div>

          {/* Split: left content + right booking card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="mt-0">
                <NavigationTabs />
              </div>
              
              <div className="mt-6">
                <h2 className="text-xl font-semibold mb-4">Collections</h2>
                <CollectionsGrid />
              </div>
              
              <div className="mt-6" id="products">
                <h2 className="text-xl font-semibold mb-4">Products</h2>
                <p className="text-gray-600">Browse our latest products and custom tailoring options.</p>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-4 lg:sticky lg:top-6">
                <AppointmentBooking />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
