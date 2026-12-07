// import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProductCards from './components/ProductCards'

// App.jsx
const App = () => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-100">
      <Navbar />

      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 items-start justify-items-center gap-6 p-8 max-w-6xl mx-auto w-full">
        <ProductCards />
        <ProductCards />
        <ProductCards />
        <ProductCards />
        <ProductCards />
      </div>

      <Footer />
    </div>
  )
}

export default App