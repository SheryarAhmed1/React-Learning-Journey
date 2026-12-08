import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductCards from './components/ProductCards';
import Dashboard from './components/Dashboard';

const App = () => {
  return (
      <div className="min-h-screen w-full flex flex-col bg-gray-100">
        <Navbar />

        <div className="flex-1 w-full">
          <Routes>
            <Route
              path="/"
              element={
                <div className="grid grid-cols-1 md:grid-cols-3 items-start justify-items-center gap-6 p-8 max-w-6xl mx-auto w-full">
                  <ProductCards img = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" name = 'Umar' role ='UI/UX Designer' location ='📍UAE' />
                  <ProductCards img = "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" name = "John" role = 'Frontend Developer' location ='📍Germany' />
                  <ProductCards img = "https://plus.unsplash.com/premium_photo-1689977807477-a579eda91fa2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" name = 'Ali' role ='Backend Developer' location ='📍Pakistan' />
                  <ProductCards img = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" name = 'Osman' role ='Cyber Security Expert' location ='📍KSA' />
                </div>
              }
            />

            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>

        <Footer />
      </div>
  );
};

export default App;
