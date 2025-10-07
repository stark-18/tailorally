import Image from 'next/image';
import Link from 'next/link';

interface ContactInfoProps {
  icon: React.ReactNode;
  text: string;
  href: string;
}

const ContactInfo = ({ icon, text, href }: ContactInfoProps) => (
  <Link href={href} className="text-gray-600 text-sm flex items-center gap-1">
    {icon}
    {text}
  </Link>
);

const TailorProfile = () => {
  return (
    <div className="ta-card relative">
      <div className="p-4 flex flex-col md:flex-row gap-4">
        {/* Profile Image */}
        <div className="w-16 h-16 relative">
          <div className="w-full h-full bg-gray-200 rounded-md overflow-hidden">
            {/* Placeholder for profile image */}
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-xl font-bold">TONY the TAILOR</h1>
              <p className="text-gray-600 text-xs">Subtitle</p>
            </div>
            <div className="flex items-center">
              {/* Star Rating */}
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="ta-badge-online ml-2">Online Store</span>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            <ContactInfo 
              href="https://www.tonythetailor.com" 
              text="www.tonythetailor.com" 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              } 
            />
            <ContactInfo 
              href="mailto:tonytailor@example.com" 
              text="tonytailor@example.com" 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              } 
            />
            <ContactInfo 
              href="tel:+19876543210" 
              text="+1 987-654-3210" 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              } 
            />
            <ContactInfo 
              href="https://instagram.com/tonytailor" 
              text="@TonyTailor #keepertailoring" 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              } 
            />
          </div>
        </div>
      </div>
      
      {/* Address Section */}
      <div className="px-4 py-2 border-t border-gray-200">
        <p className="text-gray-600 text-xs">Address</p>
      </div>
      
      {/* Store Image inside card, full width */}
      <div className="w-full h-64 sm:h-80 md:h-96 bg-gray-200 overflow-hidden relative">
        <Image 
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="Tony the Tailor Store" 
          fill
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
      </div>
      

    </div>
  );
};

export default TailorProfile;