import { createContext, useState } from "react";

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookingCount, setBookingCount] = useState(0);

  const incrementBooking = () => {
    setBookingCount((prev) => prev + 1);
  };

  return (
    <BookingContext.Provider value={{ bookingCount, incrementBooking }}>
      {children}
    </BookingContext.Provider>
  );
};