import React from 'react'
import { Link } from 'react-router-dom'


export default function HotelCard({hotel}){
return (
<div className="bg-white rounded-2xl shadow p-4">
<img src={hotel.images && hotel.images[0] ? hotel.images[0] : 'https://via.placeholder.com/400x240'} alt={hotel.name} className="w-full h-44 object-cover rounded-lg mb-4" />
<h3 className="text-lg font-semibold text-primary-800">{hotel.name}</h3>
<p className="text-sm text-gray-600">{hotel.location || hotel.city || hotel.address}</p>
<div className="flex items-center justify-between mt-3">
<div className="text-primary-700 font-semibold">${hotel.pricePerNight || hotel.price || 'N/A'}</div>
<Link to={`/hotels/${hotel._id}`} className="text-sm text-primary-600">View</Link>
</div>
</div>
)
}