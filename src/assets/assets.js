import logo from './logo.svg'
import searchIcon from './searchIcon.svg'
import userIcon from './userIcon.svg'
import calenderIcon from './calenderIcon.svg'
import locationIcon from './locationIcon.svg'
import starIconFilled from './starIconFilled.svg'
import arrowIcon from './arrowIcon.svg'
import starIconOutlined from './starIconOutlined.svg'
import instagramIcon from './instagramIcon.svg'
import facebookIcon from './facebookIcon.svg'
import twitterIcon from './twitterIcon.svg'
import linkendinIcon from './linkendinIcon.svg'
import freeWifiIcon from './freeWifiIcon.svg'
import freeBreakfastIcon from './freeBreakfastIcon.svg'
import roomServiceIcon from './roomServiceIcon.svg'
import mountainIcon from './mountainIcon.svg'
import poolIcon from './poolIcon.svg'
import homeIcon from './homeIcon.svg'
import closeIcon from './closeIcon.svg'
import locationFilledIcon from './locationFilledIcon.svg'
import heartIcon from './heartIcon.svg'
import badgeIcon from './badgeIcon.svg'
import menuIcon from './menuIcon.svg'
import closeMenu from './closeMenu.svg'
import guestsIcon from './guestsIcon.svg'
import roomImg1 from './roomImg1.png'
import roomImg2 from './roomImg2.jpg'
import roomImg3 from './roomImg3.jpg'
import roomImg4 from './roomImg4.png'
import roomImg5 from './roomImg5.png'
import roomImg6 from './roomImg6.png'
import regImage from './regImage.png'
import exclusiveOfferCardImg1 from "./exclusiveOfferCardImg1.png";
import exclusiveOfferCardImg2 from "./exclusiveOfferCardImg2.png";
import exclusiveOfferCardImg3 from "./exclusiveOfferCardImg3.png";
import addIcon from "./addIcon.svg";
import dashboardIcon from "./dashboardIcon.svg";
import listIcon from "./listIcon.svg";
import uploadArea from "./uploadArea.svg";
import totalBookingIcon from "./totalBookingIcon.svg";
import totalRevenueIcon from "./totalRevenueIcon.svg";
import Aboutimage from "./bac1.jpg"


export const assets = {
    Aboutimage,
    logo,
    searchIcon,
    userIcon,
    calenderIcon,
    locationIcon,
    starIconFilled,
    arrowIcon,
    starIconOutlined,
    instagramIcon,
    facebookIcon,
    twitterIcon,
    linkendinIcon,
    freeWifiIcon,
    freeBreakfastIcon,
    roomServiceIcon,
    mountainIcon,
    poolIcon,
    closeIcon,
    homeIcon,
    locationFilledIcon,
    heartIcon,
    badgeIcon,
    menuIcon,
    closeMenu,
    guestsIcon,
    regImage,
    addIcon,
    dashboardIcon,
    listIcon,
    uploadArea,
    totalBookingIcon,
    totalRevenueIcon,
}

export const cities = [
    "Kolkata",
    "Bangalore",
    "Goa",
    "London",
];

// Exclusive Offers Dummy Data
export const exclusiveOffers = [
    { _id: 1, title: "Summer Escape Package", description: "Enjoy a complimentary night and daily breakfast", priceOff: 25, expiryDate: "Aug 31", image: exclusiveOfferCardImg1 },
    { _id: 2, title: "Romantic Getaway", description: "Special couples package including spa treatment", priceOff: 20, expiryDate: "Sep 20", image: exclusiveOfferCardImg2 },
    { _id: 3, title: "Luxury Retreat", description: "Book 60 days in advance and save on your stay at any of our luxury properties worldwide.", priceOff: 30, expiryDate: "Sep 25", image: exclusiveOfferCardImg3 },
]

// Testimonials Dummy Data
export const testimonials = [
    { id: 1, name: "Rakshit", address: "Jhargram, W.B", image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200", rating: 5, review: "I've used many booking platforms before, but none compare to the personalized experience and attention to detail that StayEasy provides." },
    
    { id: 2, name: "Shreya", address: "Indore, M.p", image: "https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=200", rating: 5, review: "Amazing service! I always find the best luxury accommodations through StayEasy. Their recommendations never disappoint!" }
];

// Facility Icon
export const facilityIcons = {
    "Free WiFi": assets.freeWifiIcon,
    "Free Breakfast": assets.freeBreakfastIcon,
    "Room Service": assets.roomServiceIcon,
    "Mountain View": assets.mountainIcon,
    "Pool Access": assets.poolIcon,
};

// For Room Details Page
export const roomCommonData = [
    { icon: assets.homeIcon, title: "Clean & Safe Stay", description: "A well-maintained and hygienic space just for you." },
    { icon: assets.badgeIcon, title: "Enhanced Cleaning", description: "This host follows Staybnb's strict cleaning standards." },
    { icon: assets.locationFilledIcon, title: "Excellent Location", description: "90% of guests rated the location 5 stars." },
    { icon: assets.heartIcon, title: "Smooth Check-In", description: "100% of guests gave check-in a 5-star rating." },
];

// User Dummy Data
export const userDummyData = {
    "_id": "user_2unqyL4diJFP1E3pIBnasc7w8hP",
    "username": "Great Stack",
    "email": "user.greatstack@gmail.com",
    "image": "https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvdXBsb2FkZWQvaW1nXzJ2N2c5YVpSSEFVYVUxbmVYZ2JkSVVuWnFzWSJ9",
    "role": "hotelOwner",
    "createdAt": "2025-03-25T09:29:16.367Z",
    "updatedAt": "2025-04-10T06:34:48.719Z",
    "__v": 1,
    "recentSearchedCities": [
        "New York"
    ]
}

// Hotel Dummy Data
export const hotelDummyData = [
  {
    _id: "hotel_001",
    name: "Urbanza Suites",
    address: "Park Street, Central Kolkata",
    contact: "+919876543210",
    owner: userDummyData,
    city: "Kolkata",
  },
  {
    _id: "hotel_002",
    name: "Heritage Palace Inn",
    address: "Salt Lake Sector V",
    contact: "+919812345678",
    owner: userDummyData,
    city: "Kolkata",
  },
  {
    _id: "hotel_003",
    name: "Hill View Stay",
    address: "MG Road, Indiranagar",
    contact: "+918765432109",
    owner: userDummyData,
    city: "Bangalore",
  },
  {
    _id: "hotel_004",
    name: "Metro Comfort Hotel",
    address: "Whitefield Main Road",
    contact: "+918700000001",
    owner: userDummyData,
    city: "Bangalore",
  },
  {
    _id: "hotel_005",
    name: "Sea Breeze Resort",
    address: "Calangute Beach Road",
    contact: "+917654321098",
    owner: userDummyData,
    city: "Goa",
  },
  {
    _id: "hotel_006",
    name: "Royal Residency",
    address: "Westminster, Central London",
    contact: "+447700900123",
    owner: userDummyData,
    city: "London",
  },
];


// Rooms Dummy Data
export const roomsDummyData = [
  {
    _id: "room_001",
    hotel: hotelDummyData[0], // Kolkata
    roomCode: "UZ-DB-101",
    roomType: "Deluxe Double Bed",
    pricePerNight: 3999,
    discountPercent: 10,
    finalPrice: 3599,
    maxGuests: 2,
    beds: 1,
    bathrooms: 1,
    sizeSqFt: 280,
    viewType: "City View",
    amenities: ["Room Service", "Mountain View", "Pool Access"],
    images: [roomImg1, roomImg2, roomImg3, roomImg4],
    rating: 4.6,
    reviewsCount: 128,
    isAvailable: true,
    policies: {
      checkIn: "12:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation within 24 hours",
      smokingAllowed: false,
    },
  },

  {
    _id: "room_002",
    hotel: hotelDummyData[1], // Kolkata
    roomCode: "HP-DB-205",
    roomType: "Premium Double Bed",
    pricePerNight: 2999,
    discountPercent: 5,
    finalPrice: 2849,
    maxGuests: 2,
    beds: 1,
    bathrooms: 1,
    sizeSqFt: 260,
    viewType: "Garden View",
    amenities: ["Room Service", "Free WiFi", "Free Breakfast"],
    images: [roomImg2, roomImg3, roomImg4, roomImg1],
    rating: 4.3,
    reviewsCount: 94,
    isAvailable: true,
    policies: {
      checkIn: "1:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation within 48 hours",
      smokingAllowed: false,
    },
  },

  {
    _id: "room_003",
    hotel: hotelDummyData[2], // Bangalore
    roomCode: "HV-DB-301",
    roomType: "Executive Double Bed",
    pricePerNight: 2499,
    discountPercent: 0,
    finalPrice: 2499,
    maxGuests: 2,
    beds: 1,
    bathrooms: 1,
    sizeSqFt: 240,
    viewType: "City View",
    amenities: ["Free WiFi", "Free Breakfast", "Room Service"],
    images: [roomImg3, roomImg4, roomImg1, roomImg2],
    rating: 4.2,
    reviewsCount: 76,
    isAvailable: true,
    policies: {
      checkIn: "12:00 PM",
      checkOut: "10:30 AM",
      cancellation: "Non-refundable",
      smokingAllowed: false,
    },
  },

  {
    _id: "room_004",
    hotel: hotelDummyData[3], // Bangalore
    roomCode: "MC-SB-112",
    roomType: "Single Bed",
    pricePerNight: 2199,
    discountPercent: 8,
    finalPrice: 2023,
    maxGuests: 1,
    beds: 1,
    bathrooms: 1,
    sizeSqFt: 180,
    viewType: "Street View",
    amenities: ["Free WiFi", "Room Service", "Pool Access"],
    images: [roomImg4, roomImg1, roomImg3, roomImg6],
    rating: 4.0,
    reviewsCount: 58,
    isAvailable: true,
    policies: {
      checkIn: "2:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation within 24 hours",
      smokingAllowed: false,
    },
  },

  {
    _id: "room_005",
    hotel: hotelDummyData[4], // Goa
    roomCode: "SB-SB-007",
    roomType: "Sea View Single Bed",
    pricePerNight: 2199,
    discountPercent: 12,
    finalPrice: 1935,
    maxGuests: 1,
    beds: 1,
    bathrooms: 1,
    sizeSqFt: 200,
    viewType: "Sea View",
    amenities: ["Free WiFi", "Room Service", "Pool Access"],
    images: [roomImg6, roomImg1, roomImg2, roomImg3],
    rating: 4.5,
    reviewsCount: 143,
    isAvailable: true,
    policies: {
      checkIn: "1:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation within 48 hours",
      smokingAllowed: false,
    },
  },

  {
    _id: "room_006",
    hotel: hotelDummyData[5], // London
    roomCode: "RT-SB-502",
    roomType: "Classic Single Bed",
    pricePerNight: 2199,
    discountPercent: 0,
    finalPrice: 2199,
    maxGuests: 1,
    beds: 1,
    bathrooms: 1,
    sizeSqFt: 190,
    viewType: "City Skyline",
    amenities: ["Free WiFi", "Room Service", "Breakfast Included"],
    images: [roomImg5, roomImg1, roomImg2, roomImg3],
    rating: 4.7,
    reviewsCount: 211,
    isAvailable: true,
    policies: {
      checkIn: "12:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation within 24 hours",
      smokingAllowed: false,
    },
  },
];




// User Bookings Dummy Data
export const userBookingsDummyData = [
    {
        "_id": "67f76839994a731e97d3b8ce",
        "user": userDummyData,
        "room": roomsDummyData[1],
        "hotel": hotelDummyData,
        "checkInDate": "2025-04-30T00:00:00.000Z",
        "checkOutDate": "2025-05-01T00:00:00.000Z",
        "totalPrice": 299,
        "guests": 1,
        "status": "pending",
        "paymentMethod": "Stripe",
        "isPaid": true,
        "createdAt": "2025-04-10T06:42:01.529Z",
        "updatedAt": "2025-04-10T06:43:54.520Z",
        "__v": 0
    },
    {
        "_id": "67f76829994a731e97d3b8c3",
        "user": userDummyData,
        "room": roomsDummyData[0],
        "hotel": hotelDummyData,
        "checkInDate": "2025-04-27T00:00:00.000Z",
        "checkOutDate": "2025-04-28T00:00:00.000Z",
        "totalPrice": 399,
        "guests": 1,
        "status": "pending",
        "paymentMethod": "Pay At Hotel",
        "isPaid": false,
        "createdAt": "2025-04-10T06:41:45.873Z",
        "updatedAt": "2025-04-10T06:41:45.873Z",
        "__v": 0
    },
    {
        "_id": "67f76810994a731e97d3b8b4",
        "user": userDummyData,
        "room": roomsDummyData[3],
        "hotel": hotelDummyData,
        "checkInDate": "2025-04-11T00:00:00.000Z",
        "checkOutDate": "2025-04-12T00:00:00.000Z",
        "totalPrice": 199,
        "guests": 1,
        "status": "pending",
        "paymentMethod": "Pay At Hotel",
        "isPaid": false,
        "createdAt": "2025-04-10T06:41:20.501Z",
        "updatedAt": "2025-04-10T06:41:20.501Z",
        "__v": 0
    }
]

// Dashboard Dummy Data
export const dashboardDummyData = {
    "totalBookings": 3,
    "totalRevenue": 897,
    "bookings": userBookingsDummyData
}