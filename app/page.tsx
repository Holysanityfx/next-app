import Center from "@/Components/Center"
import Hero from "@/Components/Hero"
import Navbar from "@/Components/Navbar"
import Simplify from "@/Components/Simplify"
import WriteUp from "@/Components/WriteUp"

 
 function page() {
   return (
     <div className='w-full  bg-amber-50 md:py-10 p-4 md:px-40 text-black'>
      <Navbar/>
      <Hero/>
      <Center/>
      <WriteUp/>  
      <Simplify/>
     </div>
   )
 }
 
 export default page