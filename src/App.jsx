import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductCards from './components/ProductCards';
import Dashboard from './components/Dashboard';

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen w-full flex flex-col bg-gray-100">
        <Navbar />

        <div className="flex-1 w-full">
          <Routes>
            <Route
              path="/"
              element={
                <div className="grid grid-cols-1 md:grid-cols-3 items-start justify-items-center gap-6 p-8 max-w-6xl mx-auto w-full">
                  <ProductCards />
                  <ProductCards />
                  <ProductCards />
                  <ProductCards />
                  <ProductCards />
                </div>
              }
            />

            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
