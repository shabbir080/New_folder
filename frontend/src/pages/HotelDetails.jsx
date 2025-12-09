import React, {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import api from '../api'


export default function HotelDetails(){
const {id} = useParams()
const [hotel, setHotel] = useState(null)
const [loading, setLoading] = useState(true)


useEffect(()=>{
const fetchHotel = async ()=>{
try{
const res = await api.get(`/hotels/${id}`)
setHotel(res.data.hotel)
}catch(err){
console.error(err)
}finally{setLoading(false)}
}
fetchHotel()
},[id])


if(loading) return <div>Loading...</div>
if(!hotel) return <div>Hotel not found</div>


return (
<div className="max-w-4xl mx-auto bg-white p-6 mt-20 rounded-2xl shadow">
<h2 className="text-2xl font-semibold text-primary-700 mb-2">{hotel.name}</h2>
<p className="text-gray-600 mb-4">{hotel.description}</p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
{hotel.images && hotel.images.map((img,i)=>(<img key={i} src={img} alt={hotel.name+i} className="w-full h-56 object-cover rounded" />))}
</div>
</div>
)
}