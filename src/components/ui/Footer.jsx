import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "About Us", path: "/about" },
    { label: "Products", path: "/products" },
    { label: "Contact", path: "/contact" },
    { label: "FAQ", path: "/faq" },
  ];

  const supportLinks = [
    { label: "Help Center", path: "/help" },
    { label: "Return Policy", path: "/returns" },
    { label: "Shipping Info", path: "/shipping" },
    { label: "Privacy Policy", path: "/privacy" },
  ];

  const socialLinks = [
    { icon: <Facebook size={18} />, href: "#" },
    { icon: <Instagram size={18} />, href: "#" },
    { icon: <Twitter size={18} />, href: "#" },
    { icon: <Linkedin size={18} />, href: "#" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">ShopX AI</h2>
          <p className="mt-3 text-gray-400 text-sm leading-relaxed">
            AI-powered E-Commerce built for smart shopping.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <Link to={link.path} className="hover:text-white transition">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            {supportLinks.map((link, idx) => (
              <li key={idx}>
                <Link to={link.path} className="hover:text-white transition">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Stay Connected</h3>
          <p className="text-gray-400 text-sm mb-3">
            Follow us on social platforms.
          </p>
          <div className="flex items-center space-x-4">
            {socialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-800 pt-4 text-center text-gray-500 text-sm">
        © {currentYear} ShopX AI — All rights reserved.
      </div>
    </footer>
  );
}
