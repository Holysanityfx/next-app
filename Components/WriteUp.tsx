 import Image from "next/image"
import Button from "./Button"

function WriteUp() {
  return (
    <div className="md:-mx-35">
        <div className="text-center font-extrabold text-2xl">What they have said </div>
        <div className="mt-8 flex flex-col   md:flex md:flex-row gap-8" >
            <div className='bg-white rounded-lg p-5 md:w-1/3 flex flex-col items-center text-center'>
                <Image
                alt="pic"
                src='/images/avatar-ali.png'
                height={40}
                width={40}
                className="-mt-10 mb-2"
                />
                <h1 className="font-bold ">Anisha Li</h1>
                <p className="text-xs mt-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi soluta, maxime dolore illo
                     odio debitis ab voluptate officiis corrupti neque, assumenda placeat dicta,
                      a est ullam officia quae! Doloribus, illo.</p>

            </div>

            <div className='bg-white rounded-lg p-5 md:w-1/3 flex flex-col items-center text-center'>
                <Image
                alt="pic"
                src='/images/avatar-ali.png'
                height={40}
                width={40}
                className="-mt-10 mb-2"
                />
                <h1 className="font-bold ">Anisha Li</h1>
                <p className="text-xs mt-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi soluta, maxime dolore illo
                     odio debitis ab voluptate officiis corrupti neque, assumenda placeat dicta,
                      a est ullam officia quae! Doloribus, illo.</p>

            </div>

            <div className='bg-white rounded-lg p-5 md:w-1/3 flex flex-col items-center text-center'>
                <Image
                alt="pic"
                src='/images/avatar-ali.png'
                height={40}
                width={40}
                className="-mt-10 mb-2"
                />
                <h1 className="font-bold ">Anisha Li</h1>
                <p className="text-xs mt-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi soluta, maxime dolore illo
                     odio debitis ab voluptate officiis corrupti neque, assumenda placeat dicta,
                      a est ullam officia quae! Doloribus, illo.</p>

            </div>
           
        </div>
        <div className="flex items-center justify-center mt-5">
            <Button/>
        </div>
         
    </div>
  )
}

export default WriteUp