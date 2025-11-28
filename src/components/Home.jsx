import React, { useState, useEffect } from 'react'

const Home = () => {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {/* Banner & Welcome */}
      <div className="mb-8">
        <h1 className="text-5xl font-extrabold text-blue-950 text-center mb-3">
          Welcome To My E-Commerce
        </h1>
        <p className="text-xl text-center text-gray-700 mb-6">
          SHOP NOW!! Discover the best products at amazing prices!
        </p>
        <section className="w-full overflow-hidden rounded-lg shadow-lg">
          <img
            src="banner.jpg"
            alt="Banner"
            className="w-full h-60 object-cover transition-transform duration-500 hover:scale-105"
          />
        </section>
      </div>

      {/* Product Dashboard */}
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(p => (
          <div
            key={p.id}
            className="bg-white rounded-lg shadow-lg p-4 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={p.image}
              alt={p.title}
              className="h-48 w-full object-contain mb-4"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-2 text-gray-800">{p.title}</h3>
              <p className="text-gray-600 mb-2">Category: {p.category}</p>
            </div>
            <p className="font-bold text-green-600 text-lg mt-2">₹ {p.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
