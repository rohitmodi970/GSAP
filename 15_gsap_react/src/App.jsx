import { useEffect } from 'react'
import gsap from 'gsap'
import './App.css'
import { useRef } from 'react'
import { useState } from 'react'
import { useGSAP } from '@gsap/react'

function App() {
  // method-1
  // gsap
  // useGSAP(()=>{
  //   gsap.to(".box",{
  //     x:500,
  //     duration:2,
  //     delay:1,
  //     repeat:true
  //   })
  // })

  //method-2
  // const gsapRef = useRef()
  // useGSAP(()=>{
  //     gsap.to(gsapRef.current,{
  //     x:500,
  //     duration:2,
  //     delay:1,
  //     repeat:true
  //   })
  // })

  //method-3

  // useGSAP(()=>{
  //   gsap.to(".box",{
  //     rotate:720,
  //     x:500,
  //     duration:1,
  //     delay:1,
  //   })
  // })

  //method-4
  // const boxRef = useRef()
  // useGSAP(()=>{
  //     gsap.from(boxRef.current,{
  //       rotate:720,
  //           x:500,
  //           duration:1,
  //           delay:1,
  //   })
  // })

  //  useGSAP(()=>{
  //   gsap.from(".box",{
  //     rotate:720,
  //     scale:0,
  //     duration:1,
  //     delay:1,
  //     opacity:0
  //   })
  // },{scope:".container1"}) //applies to only container1

  //or 
  // const contRef = useRef()
  // useGSAP(()=>{
  //   gsap.from(".box",{
  //     rotate:720,
  //     scale:0,
  //     duration:1,
  //     delay:1,
  //     opacity:0
  //   })
  // },{scope:contRef})

  //part2
  const random = () => gsap.utils.random(-500, 500, 100); //start -500 end 500 and value divisible by 10 in x asix
  const randomY = () => gsap.utils.random(-500, 500, 20); 

  const [value, setValue] = useState(0)
  const [yvalue, setYValue] = useState(0)
const rotateX = () => gsap.utils.random(-720, 720, 60);
const [roti, setRoti] = useState(0)
const imgref = useRef()
// useGSAP(()=>{
//     gsap.to(".circle",{
//       x: value,
//       duration: 1,
//       rotate:roti
//     })
// }, [rotateX,random])
// useGSAP(()=>{
//     gsap.to(imgref.current,{
//       x: value,
//       y:yvalue,
//       duration: 1,
//       rotate:roti
//     })
// }, [rotateX,random,randomY])
useGSAP(()=>{
    gsap.to(imgref.current,{
      x: value,
      y:yvalue,
      duration: 1,
      rotate:roti
    })
}, {scope:"main",dependencies:[rotateX,random,randomY]})
  return (
    <>
      {/* <main className='h-[100vh] w-[100vw] bg-black flex items-center justify-center p-5'> */}
        {/* <div  className="box h-[300px] w-[300px] bg-red-500 rounded-md">
          
        </div> */}
        {/* <div ref={gsapRef} className="box h-[300px] w-[300px] bg-red-500 rounded-md">

        </div> */}
        {/* <div ref={contRef} className="container1 p-8 border-4 border-white rounded-3xl">
          <div className="circle m-5 rounded-full h-[300px] w-[300px]  bg-gradient-to-r from-blue-400 to-blue-900 "></div>
          <div  className="box rounded-3xl h-[300px] w-[300px] bg-blue-400 m-5"></div>
        </div>
        <div className="container2">
          <div className="circle m-5 rounded-full h-[300px] w-[300px]  bg-gradient-to-r from-blue-400 to-blue-900"></div>
          <div  className="box rounded-3xl h-[300px] w-[300px] bg-blue-500 m-5"></div>
        </div> */}

      {/* </main> */}

      <main className='h-[100vh] w-[100vw] bg-black flex items-center justify-center p-5 flex-col'>
        <button 
        // onClick={()=>{
        //   // console.log(random)
        //   setValue(random)
        //   setRoti(rotateX)
        //   setYValue(randomY)
        //   console.log(value)
        //   console.log(roti)
        // }} 
        className='px-24 py-5 bg-gradient-to-r from-green-400 to-green-900 rounded-3xl font-bold text-black text-lg border-none active:scale-95'>Animate</button>
        {/* <div className="circle m-5 rounded-xl h-[300px] w-[300px]  bg-gradient-to-r from-blue-400 to-blue-900"></div> */}
        <img onClick={()=>{
          // console.log(random)
          setValue(random)
          setRoti(rotateX)
          setYValue(randomY)
          console.log(value)
          console.log(roti)
        }} ref={imgref} className='w-20' src="public\vecteezy_fly-insect-animal_24091505.png" alt="" />

      </main>
    </>
  )
}

export default App
