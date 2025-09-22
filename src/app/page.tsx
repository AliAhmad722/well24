// app/page.tsx
export default function Page() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      {/* Banner Section */}
      <section className="bg-black text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Car Store</h1>
        <p className="mt-2 text-lg">Find your dream ride today!</p>
      </section>

      {/* Cars Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="h-40 bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center">
            <span className="text-white font-semibold text-xl">Car 1</span>
          </div>
          <div className="p-4">
            <h2 className="text-xl font-bold">Sports Model X</h2>
            <p className="text-gray-600">Luxury performance sports car.</p>
            <button className="mt-3 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
              View Details
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="h-40 bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center">
            <span className="text-white font-semibold text-xl">Car 2</span>
          </div>
          <div className="p-4">
            <h2 className="text-xl font-bold">Electric Drive Z</h2>
            <p className="text-gray-600">Eco-friendly electric vehicle.</p>
            <button className="mt-3 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
              View Details
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="h-40 bg-gradient-to-r from-red-400 to-red-600 flex items-center justify-center">
            <span className="text-white font-semibold text-xl">Car 3</span>
          </div>
          <div className="p-4">
            <h2 className="text-xl font-bold">SUV Premium</h2>
            <p className="text-gray-600">Spacious family luxury SUV.</p>
            <button className="mt-3 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
              View Details
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-4">
        <p>&copy; {new Date().getFullYear()} Car Store. All rights reserved.</p>
      </footer>
    </main>
  )
}
