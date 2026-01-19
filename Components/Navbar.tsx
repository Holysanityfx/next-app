'use client'
import Image from "next/image"
import { useState } from "react"
import Button from "./Button"

function Navbar() {
    const [showBar, setShowBar] = useState(false)
  return (
    <div className="flex items-center relative justify-between mb-5 md:mb-15 ">
        <div>
         <Image
        alt="pic"
        src='/images/logo.svg'
        height={100}
        width={100}
        />
        </div>

        <div className="hidden gap-5  md:flex ">
            <a href="">Pricing</a>
            <a href="">Products</a>
            <a href="">About Us</a>
            <a href="">Carrier</a>
            <a href="">Community</a>
        </div>
          <div>
      <div className="md:flex hidden">
        <Button/>
      </div>
        

            <Image
         onClick={()=> setShowBar(true)}
        alt="menu"
        src='/images/icon-hamburger.svg'
        height={30}
        width={30}
        className="flex md:hidden cursor pointer"
        />
        </div>

        {/* mobile responsive */}
        {showBar && (
         <div className="absolute bg-white mt-68 shadow-sm rounded-lg p-4 w-full flex items-center justify-center">
            <div className="flex gap-3 w-full items-center flex-col">
            <a href="">Pricing</a>
            <a href="">Products</a>
            <a href="">About Us</a>
            <a href="">Carrier</a>
            <a href="">Community</a>
              <Image
        alt="menu"
        src='/images/icon-close.svg'
        height={20}
        width={20}
        className=" cursor pointer ml-auto"
        onClick={()=> setShowBar(false)}
        />
            
        </div>
        </div>   
        )}
        
    </div>
  )
}

export default Navbar