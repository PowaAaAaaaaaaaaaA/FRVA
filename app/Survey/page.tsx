import Image from "next/image"
import Link from "next/link"
import LogoHeader from "../Components/LogoHeader"

function page() {
  return (
    <main className="bg-[#FFFDF0] h-screen overflow-scroll overflow-x-hidden p-5">
        <div className="h-[20%] p-2 flex flex-col justify-center items-center text-black">
        {LogoHeader()}
        <h2 className="text-center">Municipality of Social Welfare and Development Office</h2>
        <p className='text-[0.6rem] lg:text-[0.8rem] text-center'>Loresm ipsum dolor sit amet consectetur adipisicing elit.</p>
        <p className='text-[0.6rem] lg:text-[0.8rem] text-center'>Lorem ipsum dolor sit amet consectetur</p>
        <p className='text-[0.6rem] lg:text-[0.8rem] text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
        <div className="flex flex-col items-center p-3 mt-10"> 
            <h1 className="text-black font-bold text-[2.5rem] text-center">Family Risk and Vulnerability Assessment</h1>       
        </div>
        {/*Form container*/}
        <div className="border-[#3405F9] bg-white border-2 p-5 w-[90%] m-auto rounded-[10px]">
        <h2 className="text-black font-bold text-[1.3rem]">I: Part 1: Lorem ipsum dolor sit, amet consectetur adipisicing elit.</h2>


<Link
className='w-[20%] h-[7%]'
href={'/Survey'}>
<button
className='rounded-[5px] flex lg:w-[15%] md:w-[20%] w-full h-full m-auto mt-5 items-center p-3 justify-center bg-[#FF3539] hover:bg-[#e2191c] cursor-pointer'>NEXT
  </button>
  </Link>

        </div>
    </main>
  )
}

export default page