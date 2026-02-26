import React, { useState, useEffect } from 'react'
import { assets, facilityIcons, roomsDummyData } from '../assets/assets'
import { useLocation, useNavigate } from 'react-router-dom'
import Star from '../components/Star'


const CheckBox = ({ label, selected = false, onChange }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
      <input
        type="checkbox"
        checked={selected}
        onChange={(e) => onChange(e.target.checked, label)}
      />
      <span className="font-light select-none">{label}</span>
    </label>
  )
}


const RadioButton = ({ label, selected = false, onChange }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
      <input
        type="radio"
        name="sortOption"
        checked={selected}
        onChange={() => onChange(label)}
      />
      <span className="font-light select-none">{label}</span>
    </label>
  )
}


const AllRooms = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const [rooms, setRooms] = useState([])
  const [filteredRooms, setFilteredRooms] = useState([])

  const [selectedTypes, setSelectedTypes] = useState([])
  const [selectedPrices, setSelectedPrices] = useState([])
  const [sortOption, setSortOption] = useState("")
  const [openFilters, setOpenFilters] = useState(false)

  const queryParams = new URLSearchParams(location.search)
  const searchQuery = queryParams.get("search")?.toLowerCase() || ""

  
  useEffect(() => {
    const storedRooms = localStorage.getItem("rooms")

    if (storedRooms) {
      const parsed = JSON.parse(storedRooms)
      setRooms(parsed)
      setFilteredRooms(parsed)
    } else {
      localStorage.setItem("rooms", JSON.stringify(roomsDummyData))
      setRooms(roomsDummyData)
      setFilteredRooms(roomsDummyData)
    }
  }, [])

  
  useEffect(() => {
    let updatedRooms = [...rooms]

    
    if (selectedTypes.length > 0) {
      updatedRooms = updatedRooms.filter(room =>
        selectedTypes.includes(room.roomType)
      )
    }
    if (searchQuery) {
    updatedRooms = updatedRooms.filter(room =>
      room.hotel.name.toLowerCase().includes(searchQuery) ||
      room.hotel.city.toLowerCase().includes(searchQuery)
    )
  }


    
    if (selectedPrices.length > 0) {
      updatedRooms = updatedRooms.filter(room => {
        return selectedPrices.some(range => {
          const [min, max] = range.split(" to ").map(Number)
          return room.pricePerNight >= min && room.pricePerNight <= max
        })
      })
    }

    
    if (sortOption === "Price Low to High") {
      updatedRooms.sort((a, b) => a.pricePerNight - b.pricePerNight)
    }

    if (sortOption === "Price High to Low") {
      updatedRooms.sort((a, b) => b.pricePerNight - a.pricePerNight)
    }

    if (sortOption === "Newest First") {
      updatedRooms.reverse()
    }

    setFilteredRooms(updatedRooms)
  }, [selectedTypes, selectedPrices, sortOption, rooms,searchQuery])

  
  const handleTypeChange = (checked, label) => {
    if (checked) {
      setSelectedTypes(prev => [...prev, label])
    } else {
      setSelectedTypes(prev => prev.filter(item => item !== label))
    }
  }

  const handlePriceChange = (checked, label) => {
    const cleanLabel = label.replace("$ ", "")
    if (checked) {
      setSelectedPrices(prev => [...prev, cleanLabel])
    } else {
      setSelectedPrices(prev => prev.filter(item => item !== cleanLabel))
    }
  }

  const clearFilters = () => {
    setSelectedTypes([])
    setSelectedPrices([])
    setSortOption("")
  }

  
  const roomTypes = ["Single Bed", "Double Bed", "Luxury Room", "Family Suite"]

  const priceRanges = [
    "0 to 500",
    "500 to 1000",
    "1000 to 2000",
    "2000 to 3000"
  ]

  const sortOptions = [
    "Price Low to High",
    "Price High to Low",
    "Newest First"
  ]

  return (
    <div className="flex flex-col-reverse lg:flex-row pt-28 px-4 md:px-16 lg:px-24 xl:px-32 gap-10">

      
      <div className="flex-1">
        <h1 className="text-4xl font-playfair mb-4">Hotel Rooms</h1>

        {filteredRooms.map((room) => (
          <div key={room._id} className="flex flex-col md:flex-row gap-6 py-10 border-b">

            <img
              src={room.images[0]}
              alt="room"
              className="md:w-1/2 rounded-xl cursor-pointer"
              onClick={() => {
                navigate(`/rooms/${room._id}`)
                window.scrollTo(0, 0)
              }}
            />

            <div className="md:w-1/2 flex flex-col gap-3">

              <p className="text-gray-500">{room.hotel.city}</p>

              <h2
                className="text-3xl font-playfair cursor-pointer"
                onClick={() => {
                  navigate(`/rooms/${room._id}`)
                  window.scrollTo(0, 0)
                }}
              >
                {room.hotel.name}
              </h2>

              <div className="flex items-center">
                <Star />
                <p className="ml-2">200+ reviews</p>
              </div>

              <div className="flex items-center gap-1 text-gray-500">
                <img src={assets.locationIcon} alt="location-icon" />
                <span>{room.hotel.address}</span>
              </div>

              <div className="flex flex-wrap gap-3 mt-3">
                {room.amenities.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg"
                  >
                    <img
                      src={facilityIcons[item]}
                      alt={item}
                      className="w-5 h-5"
                    />
                    <p className="text-xs">{item}</p>
                  </div>
                ))}
              </div>

              <p className="text-xl font-medium">
                ₹{room.pricePerNight} / night
              </p>

            </div>
          </div>
        ))}
      </div>

      
      <div className="bg-white w-80 border border-gray-300 text-gray-600">

        <div className="flex items-center justify-between px-5 py-3 border-b">
          <p className="font-medium text-gray-800">FILTERS</p>
          <button
            onClick={clearFilters}
            className="text-xs text-blue-600"
          >
            CLEAR
          </button>
        </div>

        <div className="px-5 pt-5">
          <p className="font-medium pb-2">Room Type</p>
          {roomTypes.map((type, index) => (
            <CheckBox
              key={index}
              label={type}
              selected={selectedTypes.includes(type)}
              onChange={handleTypeChange}
            />
          ))}
        </div>

        <div className="px-5 pt-5">
          <p className="font-medium pb-2">Price Range</p>
          {priceRanges.map((range, index) => (
            <CheckBox
              key={index}
              label={`$ ${range}`}
              selected={selectedPrices.includes(range)}
              onChange={handlePriceChange}
            />
          ))}
        </div>

        <div className="px-5 pt-5 pb-7">
          <p className="font-medium pb-2">Sort By</p>
          {sortOptions.map((option, index) => (
            <RadioButton
              key={index}
              label={option}
              selected={sortOption === option}
              onChange={setSortOption}
            />
          ))}
        </div>

      </div>

    </div>
  )
}

export default AllRooms
