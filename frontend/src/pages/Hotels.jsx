import React, {useEffect, useState} from 'react'
import api from '../api'
import HotelCard from '../components/HotelCard'


export default function Hotels(){
const [hotels, setHotels] = useState([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState('')


useEffect(()=>{
const fetchHotels = async ()=>{
try{
setLoading(true)
const res = await api.get('/hotels/all')
setHotels(res.data.hotels || [])
}catch(err){
setError(err.message || 'Failed to load hotels')
}finally{setLoading(false)}
}
fetchHotels()
},[])


return (
<div>
<h2 className="text-2xl font-semibold text-primary-700 mb-4">Hotels</h2>
{loading && <div>Loading...</div>}
{error && <div className="text-red-600">{error}</div>}
<div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
{hotels.map(h => <HotelCard key={h._id} hotel={h} />)}
</div>
</div>
)
}