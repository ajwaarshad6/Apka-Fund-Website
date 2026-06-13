"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // Mobile Menu Toggle
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false); // Mobile About Sub-menu Toggle
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false); // Mobile Services Sub-menu Toggle
  const pathname = usePathname();

  // --- DROPDOWN DATA ---
  const aboutDropdownItems = [
    { name: "About Us", href: "/about" },
    { name: "Board of Directors", href: "/board-of-directors" },
    { name: "Our Team", href: "/team" },
    { name: "Regulatory Information", href: "/regulatory-information" },
    { name: "Associated Companies", href: "/associated-companies" },
    { name: "Registered Agents", href: "/registered-agents" },
    { name: "News & Articles", href: "/news-and-articles" },
  ];

  const servicesDropdownItems = [
    { name: "Services Hub", href: "/services" },
    { name: "Equity Trading", href: "/services/equity-trading" },
    { name: "Online Trading", href: "/services/online-trading" },
    { name: "Research & Analysis", href: "/services/research" },
    { name: "Corporate Finance", href: "/services/corporate-finance" },
    { name: "Investment Advisory", href: "/services/advisory" },
    { name: "Roshan Digital Account", href: "/services/roshan-digital-account" },
    { name: "Sahulat Account", href: "/services/sahulat-account" },
    { name: "Digital Account Opening", href: "/services/digital-account-opening" },
    { name: "Compliance & Risk", href: "/services/compliance" },
    { name: "Customer Support", href: "/services/customer-support" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#37023F] text-white z-50 shadow-lg">
      <div className="w-full px-6 md:px-10">
        <div className="flex justify-between items-center h-20">
          
          {/* --- LOGO --- */}
          <Link href="/" className="text-2xl font-bold tracking-wider hover:text-[#FFC107] transition-colors">
            Apka Fund
          </Link>

          {/* --- DESKTOP MENU --- */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className={`text-sm font-medium hover:text-[#FFC107] transition-colors ${pathname === '/' ? 'text-[#FFC107]' : ''}`}
            >
              Home
            </Link>

            {/* --- ABOUT DROPDOWN --- */}
            <div className="relative group h-full flex items-center">
              <Link 
                href="/about" 
                className={`text-sm font-medium hover:text-[#FFC107] transition-colors flex items-center gap-1 py-6 ${pathname.startsWith('/about') ? 'text-[#FFC107]' : ''}`}
              >
                About
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </Link>

              <div className="absolute top-16 left-0 w-64 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 pointer-events-none group-hover:pointer-events-auto">
                <div className="bg-[#37023F] border border-white/10 rounded-xl shadow-2xl overflow-hidden">
                  <div className="py-2">
                    {aboutDropdownItems.map((item, index) => (
                      <Link 
                        key={index} 
                        href={item.href}
                        className="block px-4 py-3 text-sm text-white/80 hover:bg-white/10 hover:text-[#FFC107] hover:pl-6 transition-all duration-200 border-b border-white/5 last:border-0"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* --- SERVICES DROPDOWN (NEW) --- */}
            <div className="relative group h-full flex items-center">
              <Link 
                href="/services" 
                className={`text-sm font-medium hover:text-[#FFC107] transition-colors flex items-center gap-1 py-6 ${pathname.startsWith('/services') ? 'text-[#FFC107]' : ''}`}
              >
                Services
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </Link>

              {/* Services Dropdown Panel */}
              <div className="absolute top-16 left-0 w-64 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 pointer-events-none group-hover:pointer-events-auto">
                {/* Added max-h and overflow-y-auto to handle the long list of services */}
                <div className="bg-[#37023F] border border-white/10 rounded-xl shadow-2xl overflow-hidden max-h-[80vh] overflow-y-auto custom-scrollbar">
                  <div className="py-2">
                    {servicesDropdownItems.map((item, index) => (
                      <Link 
                        key={index} 
                        href={item.href}
                        className="block px-4 py-3 text-sm text-white/80 hover:bg-white/10 hover:text-[#FFC107] hover:pl-6 transition-all duration-200 border-b border-white/5 last:border-0"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <Link 
              href="/contact" 
              className={`text-sm font-medium hover:text-[#FFC107] transition-colors ${pathname === '/contact' ? 'text-[#FFC107]' : ''}`}
            >
              Contact
            </Link>
            
            <Link 
              href="/login"
              className="bg-[#FFC107] text-[#333333] px-6 py-2 rounded-full font-bold text-sm hover:bg-white transition-all shadow-md inline-block"
            >
              Login
            </Link>
          </div>

          {/* --- MOBILE MENU BUTTON --- */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU DROPDOWN --- */}
      {isOpen && (
        <div className="md:hidden bg-[#37023F] border-t border-white/10 h-screen overflow-y-auto pb-20">
          <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col">
            <Link 
              href="/" 
              className="block px-3 py-3 text-base font-medium hover:text-[#FFC107] border-b border-white/5" 
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            
            {/* MOBILE ABOUT ACCORDION */}
            <div>
              <div className="flex justify-between items-center border-b border-white/5 pr-3">
                <Link 
                  href="/about"
                  className="block px-3 py-3 text-base font-medium hover:text-[#FFC107] flex-grow"
                  onClick={() => setIsOpen(false)}
                >
                  About
                </Link>
                <button 
                  onClick={() => setIsMobileAboutOpen(!isMobileAboutOpen)}
                  className="p-2 focus:outline-none text-white/70 hover:text-[#FFC107]"
                >
                  <svg className={`w-4 h-4 transition-transform duration-300 ${isMobileAboutOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              
              <div className={`bg-[#2a0130] overflow-hidden transition-all duration-300 ${isMobileAboutOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                {aboutDropdownItems.map((item, index) => (
                  <Link 
                    key={index}
                    href={item.href}
                    className="block pl-8 pr-3 py-3 text-sm text-white/70 hover:text-[#FFC107] border-b border-white/5 last:border-0"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* MOBILE SERVICES ACCORDION (NEW) */}
            <div>
              <div className="flex justify-between items-center border-b border-white/5 pr-3">
                <Link 
                  href="/services" 
                  className="block px-3 py-3 text-base font-medium hover:text-[#FFC107] flex-grow" 
                  onClick={() => setIsOpen(false)}
                >
                  Services
                </Link>
                <button 
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                  className="p-2 focus:outline-none text-white/70 hover:text-[#FFC107]"
                >
                  <svg className={`w-4 h-4 transition-transform duration-300 ${isMobileServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              <div className={`bg-[#2a0130] overflow-hidden transition-all duration-300 ${isMobileServicesOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
                {servicesDropdownItems.map((item, index) => (
                  <Link 
                    key={index}
                    href={item.href}
                    className="block pl-8 pr-3 py-3 text-sm text-white/70 hover:text-[#FFC107] border-b border-white/5 last:border-0"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            
            <Link 
              href="/contact" 
              className="block px-3 py-3 text-base font-medium hover:text-[#FFC107]" 
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            
            <Link 
              href="/login"
              className="mt-6 w-full bg-[#FFC107] text-[#333333] px-6 py-4 rounded-full font-bold hover:bg-white transition-all shadow-lg text-center block"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}