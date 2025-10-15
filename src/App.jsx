import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Outlet from './components/Outlet'

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export default function App(){
  return (
    <div>
      <Header/>
      <Outlet/>
      <Footer/>
    </div>
  );
}
