import React from "react";
import { TbBrandMeta } from "react-icons/tb";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";

const Topbar = () => {
  return (
    <div className="bg-black text-white border-b border-white/10">
      <div className="container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-2">
        
        {/* Social Icons */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#"
            className="text-gray-400 hover:text-white transition-colors duration-200"
            aria-label="Facebook"
          >
            <TbBrandMeta className="h-4 w-4" />
          </a>

          <a
            href="#"
            className="text-gray-400 hover:text-white transition-colors duration-200"
            aria-label="Instagram"
          >
            <IoLogoInstagram className="h-4 w-4" />
          </a>

          <a
            href="#"
            className="text-gray-400 hover:text-white transition-colors duration-200"
            aria-label="Twitter"
          >
            <RiTwitterXLine className="h-4 w-4" />
          </a>
        </div>

        {/* Shipping Message */}
        <div className="flex-1 text-center">
          <span className="text-[10px] sm:text-xs tracking-[1.5px] uppercase text-gray-300">
            We ship worldwide — Fast & reliable shipping
          </span>
        </div>

        {/* Phone */}
        <div className="hidden md:block">
          <a
            href="tel:+911234567890"
            className="text-xs tracking-wide text-gray-400 hover:text-white transition-colors duration-200"
          >
            +91 1234567890
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;