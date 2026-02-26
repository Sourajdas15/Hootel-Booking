import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 pt-20 pb-30 bg-white">
      
      
      <Title
        title="About StayEasy"
        subTitle="Comfort, trust, and unforgettable stays — wherever your journey takes you."
      />

      
      <div className="flex flex-col md:flex-row items-center gap-12 mt-20">
        
        
        <img
          src={assets.Aboutimage}
          alt="About StayEasy"
          className="w-full md:w-1/2 rounded-xl shadow"
        />

        
        <div className="md:w-1/2">
          <h2 className="font-playfair text-3xl mb-4">
            Your Journey Starts With Us
          </h2>

          <p className="text-gray-500 leading-relaxed">
            StayEasy is a modern hotel booking platform designed to help travelers
            find premium stays with ease. From luxury resorts to budget-friendly
            hotels, we connect you with the best accommodations worldwide.
          </p>

          <p className="text-gray-500 leading-relaxed mt-4">
            Our mission is simple — make travel planning effortless, transparent,
            and enjoyable. With verified listings, real guest reviews, and seamless
            booking, StayEasy ensures comfort at every step.
          </p>
        </div>
      </div>

      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">
        {[
          { label: 'Happy Guests', value: '25K+' },
          { label: 'Hotels Worldwide', value: '3,200+' },
          { label: 'Destinations', value: '120+' },
          { label: 'Years of Trust', value: '8+' },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-slate-50 p-6 rounded-xl text-center shadow-sm"
          >
            <p className="text-3xl font-bold text-gray-800">
              {item.value}
            </p>
            <p className="text-gray-500 mt-2">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default About
