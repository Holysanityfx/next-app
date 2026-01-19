import React from 'react'

function Center() {
  return (
    <div className='md:flex md:gap-20 my-7 '>
        <div className='md:w-1/2'>
        <h1 className='font-extrabold text-center md:text-start text-5xl mb-5'>Whats Different About Manage</h1>
        <p className='text-center md:text-start'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod quisquam, possimus
             ullam quas ipsa tempora cupiditate molestias explicabo
             fugiat placeat! Officia eaque, odio quis reprehenderit quaerat iste neque aliquam officiis.
        </p>
       </div>

       <div className=' md:w-1/2'>
        <div>
            <header className='flex gap-10 items-center '> <button className='bg-red-500 py-2 px-5 rounded-full text-white'>01</button> <h1 className='font-bold'>Track company Wide progree</h1></header>
            <p className='ml-25'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat qui
                 ipsum molestiae dolorum similique, provident non illo? Vitae 
                praesentium obcaecati totam doloremque rem voluptas ipsam deserunt ratione quae. Dicta, placeat.
            </p>
        </div>

        <div >
            <header className='flex gap-10 items-center '> <button className='bg-red-500 py-2 px-5 rounded-full text-white'>02</button> <h1 className='font-bold'>Track company Wide progree</h1></header>
            <p className='ml-25'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat qui
                 ipsum molestiae dolorum similique, provident non illo? Vitae 
                praesentium obcaecati totam doloremque rem voluptas ipsam deserunt ratione quae. Dicta, placeat.
            </p>
        </div>

        <div>
            <header className='flex gap-10 items-center '> <button className='bg-red-500 py-2 px-5 rounded-full text-white'>02</button> <h1 className='font-bold'>Track company Wide progree</h1></header>
            <p className='ml-25'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat qui
                 ipsum molestiae dolorum similique, provident non illo? Vitae 
                praesentium obcaecati totam doloremque rem voluptas ipsam deserunt ratione quae. Dicta, placeat.
            </p>
        </div>


       </div>
    </div>
  )
}

export default Center