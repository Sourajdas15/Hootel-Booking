import React from 'react'
import { assets, cities } from '../assets/assets'

const HotelReg = ({ onClose }) => {

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const contact = e.target.contact.value;
    const address = e.target.address.value;
    const city = e.target.city.value;

    const newHotel = {
      _id: Date.now().toString(),
      hotel: {
        name,
        address,
        city,
        contact, 
        owner: {
          image: assets.roomImg1
        }
      },
      roomType: "Standard Room",
      pricePerNight: 999,
      amenities: ["Room Service"],
      images: [assets.roomImg1],
      // images: [assets.roomImg1.toString()],

      isAvailable: true
    };

    try {
      const storedRooms = localStorage.getItem("rooms");
      const rooms = storedRooms ? JSON.parse(storedRooms) : [];

      const updatedRooms = [...rooms, newHotel];

      localStorage.setItem("rooms", JSON.stringify(updatedRooms));

      onClose(); 
    } catch (error) {
      console.error("Error saving hotel:", error);
    }
  };

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/70'>
      <form
        onSubmit={handleSubmit}
        className='flex bg-white rounded-xl max-w-4xl max-md:mx-2'
      >

        <img
          src={assets.regImage}
          alt="reg-image"
          className='w-1/2 rounded-xl hidden md:block'
        />

        <div className='relative flex flex-col items-center md:w-1/2 p-8 md:p-10'>

          <img
            onClick={onClose}
            src={assets.closeIcon}
            alt="close-icon"
            className='absolute top-4 right-4 h-4 w-4 cursor-pointer'
          />

          <p className='text-2xl font-semibold mt-6'>Register Your Hotel</p>

         
          <div className='w-full mt-4'>
            <label className="font-medium text-gray-500">Hotel Name</label>
            <input
              name='name'
              type="text"
              className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
              required
            />
          </div>

         
          <div className='w-full mt-4'>
            <label className="font-medium text-gray-500">Phone</label>
            <input
              name='contact'
              type="number"
              className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
              required
            />
          </div>

         
          <div className='w-full mt-4'>
            <label className="font-medium text-gray-500">Address</label>
            <input
              name='address'
              type="text"
              className="border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light"
              required
            />
          </div>

         
          <div className='w-full mt-4 max-w-60 mr-auto'>
            <label className="font-medium text-gray-500">City</label>
            <select
              name="city"
              className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light'
              required
            >
              <option value="">Select City</option>
              {cities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <button
            type='submit'
            className='bg-indigo-500 hover:bg-indigo-600 transition-all text-white mr-auto px-6 py-2 rounded cursor-pointer mt-6'
          >
            Register
          </button>

        </div>
      </form>
    </div>
  )
}

export default HotelReg
