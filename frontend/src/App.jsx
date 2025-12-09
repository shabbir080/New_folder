import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Hotels from './pages/Hotels'
import CreateHotel from './pages/CreateHotel'
import HotelDetails from './pages/HotelDetails'
import Auth from './pages/Auth'


export default function App(){
return (
<div className="min-h-screen">
<Navbar />
<main className="container mx-auto p-6">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/hotels" element={<Hotels />} />
<Route path="/hotels/create" element={<CreateHotel />} />
<Route path="/hotels/:id" element={<HotelDetails />} />
<Route path="/auth" element={<Auth />} />
</Routes>
</main>
</div>
)
}