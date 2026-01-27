import { Mail, Phone, Linkedin, Instagram } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [showFullText, setShowFullText] = useState(false);

  const fullText =
    "SYNTIARO is an innovation based IT services company, focused on driving business growth through technology. Our mission is to integrate technology seamlessly into business operations to boost efficiency and innovation. SYNTIARO is committed to empowering organizations with scalable, future-ready digital solutions.";
  const truncatedText =
    "SYNTIARO is an innovation based IT services company, focused on driving business growth through technology. Our mission is to integrate technology seamlessly into business operations to boost efficiency and innovation.";

  const services = [
    "Agriculture",
    "Education",
    "Health Care",
    "Banking",
    "HRMS",
    "CRM",
    "Drop Shipping",
    "IT Consulting",
    "Desktop Support",
    "Cloud Services",
    "Staff Augmentation",
  ];

  const quickLinks = [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#" },
    { name: "Product", href: "#" },
    { name: "Innovation", href: "#" },
    { name: "Services", href: "#" },
    { name: "Landing Page", href: "#" },
    { name: "Hostingermail", href: "https://mail.hostinger.com/v2/auth/login?_user=hr@vedhaaiinfotech.com" },
    { name: "Webmail", href: "https://sg2plzcpnl508788.prod.sin2.secureserver.net:2096/" },
  ];

  const legal = [
    "Mission",
    "Vision",
    "Privacy Policy",
    "Terms & Conditions",
    "Return Policy",
  ];

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-black to-slate-950 dark:from-black dark:via-gray-950 dark:to-black text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl mb-4 font-bold text-white transition-colors duration-300">
              SYNTIARO
            </h3>
          <p className="text-gray-200 dark:text-gray-300 leading-relaxed transition-colors duration-300">
  SYNTIARO is an innovation based IT services company, focused on driving business growth through technology. 
  Our mission is to integrate technology seamlessly into business operations to boost
  {!showFullText && (
    <>
      <br />
      <span
        onClick={() => setShowFullText(true)}
        className="cursor-pointer text-sm text-teal-400 dark:text-teal-500 hover:underline"
      >
        Read More
      </span>
    </>
  )}

  {showFullText && (
    <>
      {" "}
      efficiency and innovation. SYNTIARO is committed to empowering organizations with scalable, 
      future-ready digital solutions.
    </>
  )}
</p>

{showFullText && (
  <button
    onClick={() => setShowFullText(false)}
    className="mt-2 text-sm text-teal-400 dark:text-teal-500 hover:underline"
  >
    Read Less
  </button>
)}

            <p className="text-sm text-gray-300 dark:text-gray-400 mb-4 transition-colors duration-300">
              CIN: <span className="font-mono font-bold">U72900PN2022PTC207371</span>
            </p>
            <div className="space-y-2 text-sm text-gray-200 dark:text-gray-300 transition-colors duration-300">
              <div>
                <p className="text-teal-400 dark:text-teal-500 font-semibold mb-1">Add :-</p>
                <p>
                  First Floor No-101, Gurudwara chowk, Shree Ganesh Building, near Akurdi Railway Station Rd, Akurdi, Pune-411033
                </p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white border-b-2 border-white pb-2 inline-block transition-colors duration-300">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="text-gray-200 dark:text-gray-300 hover:text-teal-400 dark:hover:text-teal-500 transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white border-b-2 border-white pb-2 inline-block transition-colors duration-300">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-200 dark:text-gray-300 hover:text-teal-400 dark:hover:text-teal-500 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white border-b-2 border-white pb-2 inline-block transition-colors duration-300">
              Legal
            </h4>
            <ul className="space-y-2">
              {legal.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-200 dark:text-gray-300 hover:text-teal-400 dark:hover:text-teal-500 transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white border-b-2 border-white pb-2 inline-block transition-colors duration-300">
              Get In Touch
            </h4>
            <div className="space-y-3 mb-16">
              <a
                href="tel:+919112114422"
                className="flex items-center gap-2 text-gray-200 dark:text-gray-300 hover:text-teal-400 dark:hover:text-teal-500 transition-colors text-sm"
              >
                <Phone className="w-4 h-4 text-teal-400 dark:text-teal-500" />
                +91 911 211 4422
              </a>
              <a
                href="mailto:info@syntiaro.com"
                className="flex items-center gap-2 text-gray-200 dark:text-gray-300 hover:text-teal-400 dark:hover:text-teal-500 transition-colors text-sm"
              >
                <Mail className="w-4 h-4 text-teal-400 dark:text-teal-500" />
                info@syntiaro.com
              </a>
            </div>

            <div className="mt-8">
              <h4 className="text-sm font-semibold mb-3 text-white">Follow Us</h4>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/company/syntiaro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded bg-white hover:bg-gradient-to-br hover:from-teal-500 hover:to-cyan-500 flex items-center justify-center transition-all duration-300 border border-gray-200"
                >
                  <Linkedin className="w-5 h-5 text-black" />
                </a>
                <a
                  href="https://www.instagram.com/_syntiaro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded bg-white hover:bg-gradient-to-br hover:from-teal-500 hover:to-cyan-500 flex items-center justify-center transition-all duration-300 border border-gray-200"
                >
                  <Instagram className="w-5 h-5 text-black" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-6">
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent dark:from-transparent dark:via-gray-600 dark:to-transparent transition-colors duration-300"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <p className="text-center text-sm text-gray-200 dark:text-gray-300 transition-colors duration-300">
            All Rights Reserved by SYNTIARO
          </p>
        </div>
      </div>
    </footer>
  );
}
