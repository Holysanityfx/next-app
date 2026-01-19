import React from 'react'
import Image from 'next/image'
import Button from './Button'

function Hero() {
  return (
    <div className='md:flex w-full  flex flex-col-reverse md:flex-row items-center md:items-start  md:justify-between'>
        <div className='md:w-1/2 flex flex-col items-center text-center md:text-start md:items-start   md:flex-col gap-4'>
            <h1 className='font-extrabold text-6xl'>Bring Everyone to build better future</h1>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur aliquam 
                ipsum ab ea temporibus tempora 
                saepe nam rem repellat molestiae sapiente quisquam eveniet officia sit, expedita 
                non vero soluta! Tempore?
            </p>
    
        </div>
        <Image 
        alt='heroimage'
        src='/images/illustration-intro.svg'
        height={400}
        width={400}
        />
    </div>
  )
}

export default Hero