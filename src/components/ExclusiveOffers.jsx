import React from 'react'
import Title from './Title'
import { assets, exclusiveOffers } from '../assets/assets'

const ExclusiveOffers = () => {
  return (
    <div className="flex flex-col px-6 md:px-16 lg:px-24 xl:px-32 pt-20 pb-24">

      {/* Header */}
      <div className="flex flex-col md:flex-row items-center justify-between w-full">
        <Title
          align="left"
          title="Exclusive Offers"
          subTitle="Unlock handpicked deals on premium stays, available for a limited time."
        />

        <button className="group flex items-center gap-2 font-medium cursor-pointer max-md:mt-12">
          View all Offers
          <img
            src={assets.arrowIcon}
            alt="arrow icon"
            className="group-hover:translate-x-1 transition-all"
          />
        </button>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 w-full">
        {exclusiveOffers.map((item) => (
          <div
            key={item._id}
            className="group relative flex flex-col justify-between rounded-xl text-white bg-cover bg-center px-4 pt-16"
            style={{ backgroundImage: `url(${item.image})` }}
          >
            {/* Discount badge */}
            <p className="absolute top-4 left-4 px-3 py-1 text-xs bg-white text-gray-800 font-medium rounded-full">
              {item.priceOff}% OFF
            </p>

            {/* Content */}
            <div>
              <p className="text-2xl font-medium font-playfair">
                {item.title}
              </p>
              <p className="text-sm text-white/90">
                {item.description}
              </p>
              <p className="text-xs text-white/70 mt-3">
                Expires {item.expiryDate}
              </p>
            </div>

            {/* CTA */}
            <button className="flex items-center gap-2 font-medium cursor-pointer mt-4 mb-5">
              View Offer
              <img
                src={assets.arrowIcon}
                alt="arrow icon"
                className="invert group-hover:translate-x-1 transition-all"
              />
            </button>
          </div>
        ))}
      </div>

    </div>
  )
}

export default ExclusiveOffers

