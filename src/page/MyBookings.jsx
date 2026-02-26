import React, { useState } from 'react'
import Title from '../components/Title'
import { useBooking } from '../context/BookingContext'

const MyBookings = () => {

  const { bookings, deleteBooking, updateBooking } = useBooking()

  
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  
  const [editingId, setEditingId] = useState(null)
  const [tempDates, setTempDates] = useState({ checkIn: '', checkOut: '' })

  
  const startEdit = (booking) => {
    setEditingId(booking._id)
    setTempDates({
      checkIn: booking.checkInDate,
      checkOut: booking.checkOutDate
    })
  }

  // Save Edited Dates
  const handleSave = (id, pricePerNight) => {
    const start = new Date(tempDates.checkIn)
    const end = new Date(tempDates.checkOut)

    if (end <= start) {
      alert("Check-out date must be after check-in date")
      return
    }

    const diffDays =
      Math.ceil((end - start) / (1000 * 60 * 60 * 24))

    const newTotal = diffDays * pricePerNight

    updateBooking(id, {
      checkInDate: tempDates.checkIn,
      checkOutDate: tempDates.checkOut,
      totalPrice: newTotal
    })

    setEditingId(null)
  }

  return (
    <div className='py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32'>

      <Title
        title='My Bookings'
        subTitle='Manage your reservations'
        align='left'
      />

      <div className='max-w-6xl mt-8 w-full text-gray-800'>

        {bookings.length === 0 ? (
          <p className="mt-6 text-gray-500">No bookings yet.</p>
        ) : (
          <>
            {/* Header */}
            <div className='hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium py-3'>
              <div>Hotels</div>
              <div>Date & Timings</div>
              <div className='text-right'>Actions</div>
            </div>

            
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className='grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 py-6'
              >

               
                <div className='flex flex-col md:flex-row'>
                  <img
                    src={booking.room.images[0]}
                    alt=""
                    className='md:w-44 rounded shadow object-cover h-32'
                  />
                  <div className='flex flex-col gap-1.5 md:ml-4 max-md:mt-3'>
                    <p className='font-playfair text-2xl'>
                      {booking.hotel.name}
                    </p>
                    <p className='text-base font-medium text-orange-600'>
                      Total: ${booking.totalPrice}
                    </p>
                  </div>
                </div>

                
                <div className='flex flex-row items-center gap-6 mt-3'>
                  {editingId === booking._id ? (
                    <div className='flex flex-col gap-2'>
                      <input
                        type="date"
                        className='border p-1 text-sm'
                        value={tempDates.checkIn}
                        onChange={(e) =>
                          setTempDates({
                            ...tempDates,
                            checkIn: e.target.value
                          })
                        }
                      />
                      <input
                        type="date"
                        className='border p-1 text-sm'
                        value={tempDates.checkOut}
                        onChange={(e) =>
                          setTempDates({
                            ...tempDates,
                            checkOut: e.target.value
                          })
                        }
                      />
                    </div>
                  ) : (
                    <>
                      <div>
                        <p className='text-xs text-gray-400'>Check-In</p>
                        <p className="text-sm">
                          {new Date(booking.checkInDate).toDateString()}
                        </p>
                      </div>
                      <div>
                        <p className='text-xs text-gray-400'>Check-Out</p>
                        <p className="text-sm">
                          {new Date(booking.checkOutDate).toDateString()}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                
                <div className='flex flex-col md:items-end justify-center gap-2 mt-4 md:mt-0'>

                  {editingId === booking._id ? (
                    <button
                      type="button"
                      onClick={() =>
                        handleSave(
                          booking._id,
                          booking.room.pricePerNight
                        )
                      }
                      className='bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded text-sm transition'
                    >
                      Save Changes
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startEdit(booking)}
                      className='border border-gray-300 px-4 py-1.5 rounded text-sm hover:bg-gray-50 transition'
                    >
                      Edit Dates
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(booking._id)}
                    className='text-red-500 text-sm hover:underline'
                  >
                    Cancel Booking
                  </button>

                </div>
              </div>
            ))}
          </>
        )}
      </div>

      
      {confirmDeleteId && (
        <div
          onClick={() => setConfirmDeleteId(null)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white p-6 rounded-xl shadow-2xl w-80 text-center"
          >
            <p className="text-lg font-semibold mb-4 text-gray-800">
              Are you sure you want to cancel this booking?
            </p>

            <div className="flex justify-center gap-4 mt-6">
              <button
                type="button"
                onClick={() => {
                  deleteBooking(confirmDeleteId)
                  setConfirmDeleteId(null)
                }}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
              >
                Yes, Cancel
              </button>

              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="border border-gray-300 hover:bg-gray-100 px-4 py-2 rounded-lg transition"
              >
                No
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}

export default MyBookings
