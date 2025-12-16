import './App.css'
import { useState } from 'react'
import Header from "./components/Header"
import Agecomponents from "./components/Agecomponents"
import Datacomponents from "./components/Datacomponents"

function App() {
  return (
    <div>
      <Header/>
      <Agecomponents/>
      <Datacomponents/>    
    </div>
  )
}

export default App

