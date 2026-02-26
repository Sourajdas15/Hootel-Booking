import React, { createContext, useContext, useEffect, useState } from "react";

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {

  
  const [bookings, setBookings] = useState(() => {
    const stored = localStorage.getItem("bookings");
    return stored ? JSON.parse(stored) : [];
  });

  // Save to localStorage whenever bookings change
  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (newBooking) => {
    setBookings(prev => [...prev, newBooking]);
  };

  const deleteBooking = (id) => {
    setBookings(prev => prev.filter(b => b._id !== id));
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, deleteBooking }}>
      {children}
    </BookingContext.Provider>
  );
};
