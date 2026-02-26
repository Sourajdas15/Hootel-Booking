import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className="bg-gray-900 text-gray-400 pt-14 px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <img
            src={assets.logo}
            alt="logo"
            className="mb-4 h-8 opacity-90"
          />
          <p className="text-sm leading-relaxed">
            Discover the world's most extraordinary places to stay, from boutique hotels to luxury villas and private islands.
          </p>
          <div className="flex items-center gap-4 mt-5">
            <img src={assets.instagramIcon} className="w-5 hover:scale-110 transition cursor-pointer" />
            <img src={assets.facebookIcon} className="w-5 hover:scale-110 transition cursor-pointer" />
            <img src={assets.twitterIcon} className="w-5 hover:scale-110 transition cursor-pointer" />
            <img src={assets.linkendinIcon} className="w-5 hover:scale-110 transition cursor-pointer" />
          </div>
        </div>

        {/* Company */}
        <div>
          <p className="text-white font-semibold mb-4">Company</p>
          <ul className="flex flex-col gap-2 text-sm">
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Press</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
            <li className="hover:text-white cursor-pointer">Partners</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <p className="text-white font-semibold mb-4">Support</p>
          <ul className="flex flex-col gap-2 text-sm">
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Safety Information</li>
            <li className="hover:text-white cursor-pointer">Cancellation</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
            <li className="hover:text-white cursor-pointer">Accessibility</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <p className="text-white font-semibold mb-4">Stay Updated</p>
          <p className="text-sm mb-4">
            Get travel inspiration and exclusive deals straight to your inbox.
          </p>
          <div className="flex bg-white rounded-full overflow-hidden">
            <input
              type="text"
              placeholder="Enter your email"
              className="flex-1 px-4 h-10 text-sm text-gray-700 outline-none"
            />
            <button className="bg-black px-5 flex items-center justify-center">
              <img src={assets.arrowIcon} className="w-3 invert" />
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Footer
