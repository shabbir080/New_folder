import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-primary-700 drop-shadow-sm">
          Find Your Perfect Stay
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
          Browse luxury hotels, manage rooms, and book your next travel
          with our seamless and modern hotel management system.
        </p>

        <div className="mt-10 flex justify-center gap-6 flex-wrap">
          <Link
            to="/hotels"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg shadow-lg transform hover:scale-105 hover:shadow-2xl transition duration-300"
          >
            Explore Hotels
          </Link>

          <Link
            to="/hotels/create"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-green-400 to-blue-500 text-white text-lg shadow-lg transform hover:scale-105 hover:shadow-2xl transition duration-300"
          >
            Add New Hotel
          </Link>
        </div>

        {/* Hero Image */}
        <div className="mt-14">
          <img
            src="https://images.unsplash.com/photo-1501117716987-c8e1ecb2107a?auto=format&fit=crop&w=1200&q=60"
            alt="Hotel"
            className="rounded-3xl shadow-2xl w-full max-w-4xl mx-auto hover:scale-105 transition-transform duration-500"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-primary-800 mb-12">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="p-8 bg-gradient-to-tr from-purple-100 to-pink-100 rounded-3xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition duration-300">
              <div className="text-purple-600 text-4xl mb-4">🏨</div>
              <h3 className="text-xl font-semibold text-primary-700">
                Manage Hotels Easily
              </h3>
              <p className="text-gray-600 mt-2">
                Add, update, or remove hotels with a smooth and fast interface.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 bg-gradient-to-tr from-green-100 to-blue-100 rounded-3xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition duration-300">
              <div className="text-green-600 text-4xl mb-4">🛏️</div>
              <h3 className="text-xl font-semibold text-primary-700">
                Control Room Bookings
              </h3>
              <p className="text-gray-600 mt-2">
                View availability, set room details, manage pricing & more.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-8 bg-gradient-to-tr from-yellow-100 to-orange-100 rounded-3xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition duration-300">
              <div className="text-yellow-600 text-4xl mb-4">📩</div>
              <h3 className="text-xl font-semibold text-primary-700">
                Email Notifications
              </h3>
              <p className="text-gray-600 mt-2">
                Automatic verification, welcome, and password reset emails.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-primary-800 text-center text-primary-50 mt-10">
        <p>© {new Date().getFullYear()} TripManage — All rights reserved.</p>
      </footer>
    </div>
  );
}
