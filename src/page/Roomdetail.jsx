import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom' 
import { assets, facilityIcons, roomCommonData } from '../assets/assets'
import Star from '../components/Star'
import { useBooking } from '../context/BookingContext' 

const Roomdetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addBooking } = useBooking() 

  const [room, setRoom] = useState(null)
  const [mainImage, setMainImage] = useState(null)

  // Form States
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)

  useEffect(() => {
    const storedRooms = JSON.parse(localStorage.getItem("rooms")) || []
    const selectedRoom = storedRooms.find(
      (room) => room._id.toString() === id
    )

    if (selectedRoom) {
      setRoom(selectedRoom)
      setMainImage(selectedRoom.images[0])
    }
  }, [id])

  
  const handleSubmit = (e) => {
    e.preventDefault()
    
    
    const start = new Date(checkIn)
    const end = new Date(checkOut)
    const diffInTime = end.getTime() - start.getTime()
    const diffInDays = Math.ceil(diffInTime / (1000 * 3600 * 24)) || 1
    const total = diffInDays * room.pricePerNight

    
    const newBooking = {
      _id: Date.now().toString(), // Generate a unique ID Contains images and roomType for MyBookings
      room: room,                 
      hotel: room.hotel,          
      guests: guests,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      totalPrice: total
    }

    addBooking(newBooking) // Send to context and localStorage
    navigate('/my-bookings') // Redirect to the bookings page
  }

  if (!room) {
    return (
      <div className="py-40 text-center text-2xl font-semibold">
        Room not found
      </div>
    )
  }

  return (
    <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32'>

      
      <div className='flex flex-col md:flex-row items-start md:items-center gap-2'>
        <h1 className='text-3xl md:text-4xl font-playfair'>
          {room.hotel.name}
          <span className='font-inter text-sm'>
            {" "}({room.roomType})
          </span>
        </h1>
        <p className='text-xs font-inter py-1.5 px-3 text-white bg-orange-500 rounded-full'>
          20% OFF
        </p>
      </div>

      <div className='flex items-center gap-1 mt-2'>
        <Star />
        <p className='ml-2'>200+ reviews</p>
      </div>

      <div className='flex items-center gap-1 text-gray-500 mt-2'>
        <img src={assets.locationIcon} alt="location-icon" />
        <span>{room.hotel.address}</span>
      </div>

      <div className='flex flex-col lg:flex-row mt-6 gap-6'>
        <div className='lg:w-1/2 w-full'>
          <img
            src={mainImage}
            alt="Room"
            className='w-full h-[400px] rounded-xl shadow-lg object-cover'
          />
        </div>

        <div className='grid grid-cols-2 gap-4 lg:w-1/2 w-full'>
          {room.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt="Room"
              onClick={() => setMainImage(image)}
              className={`w-full h-[190px] rounded-xl shadow-md object-cover cursor-pointer 
              ${mainImage === image ? 'outline outline-3 outline-orange-500' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className='flex flex-col md:flex-row md:justify-between mt-10'>
        <div>
          <h2 className='text-3xl md:text-4xl font-playfair'>
            Experience Luxury Like Never Before
          </h2>

          <div className='flex flex-wrap items-center mt-3 mb-6 gap-4'>
            {room.amenities.map((item, index) => (
              <div
                key={index}
                className='flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100'
              >
                <img
                  src={facilityIcons[item]}
                  alt={item}
                  className='w-5 h-5'
                />
                <p className='text-xs'>{item}</p>
              </div>
            ))}
          </div>
        </div>

        <p className='text-2xl font-medium'>
          ₹{room.pricePerNight}/night
        </p>
      </div>

     
      <form
        onSubmit={handleSubmit}
        className='flex flex-col md:flex-row items-start md:items-center justify-between bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.15)] p-6 rounded-xl mx-auto mt-16 max-w-6xl'
      >

        <div className='flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-500'>

          <div className='flex flex-col'>
            <label className='font-medium'>Check-In</label>
            <input
              type="date"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className='rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none'
            />
          </div>

          <div className='hidden md:block w-px h-10 bg-gray-300'></div>

          <div className='flex flex-col'>
            <label className='font-medium'>Check-Out</label>
            <input
              type="date"
              required
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className='rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none'
            />
          </div>

          <div className='hidden md:block w-px h-10 bg-gray-300'></div>

          <div className='flex flex-col'>
            <label className='font-medium'>Guests</label>
            <input
              type="number"
              min="1"
              required
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className='max-w-20 rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none'
            />
          </div>
        </div>

        <button
          type='submit'
          className='bg-primary hover:bg-primary-dull active:scale-95 transition-all text-white rounded-md max-md:w-full max-md:mt-6 md:px-20 py-3'
        >
          Check Availability
        </button>
      </form>

      
      <div className='mt-20 space-y-4'>
        {roomCommonData.map((spec, index) => (
          <div key={index} className='flex items-start gap-2'>
            <img src={spec.icon} alt={spec.title} className='w-6' />
            <div>
              <p className='text-base font-medium'>{spec.title}</p>
              <p className='text-gray-500'>{spec.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Roomdetail