import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  useEffect(()=>{
   let times = 1
    document.getElementById("leftBtn").addEventListener("click",()=>{
      document.getElementById("ulList").scroll(105*times,10)
      times++
    })

  },[])
  return (
    <>
    <div className="container">
      <h3 className='greet'>Welcome Chityala!</h3>
      <div className='banner'></div>
      <div className='row'>
        <div id='leftBtn'>left</div>
        <div id='rightBtn'>right</div>
    <ul id='ulList'><li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li>
    <li>options</li></ul>

      </div>
      <div className='mainScreen'>
        <div className='sidebar'>

    <ul className='main'><li>Account</li></ul>

    <ul className='secondary'><li>Stickers</li>
    <li>Cards</li>
    <li>Gifts</li>
    <li>Prints</li>
    <li>Home Decor</li>
    </ul>
        </div>
        <div className='child2'>
        <div className='maincontent  '>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>

        </div>
        <div className='maincontent '>
          <div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
        </div>
        <div className='maincontent '>
          <div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
<div className="cards"></div>
        </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
