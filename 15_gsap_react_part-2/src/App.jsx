import { useRef } from 'react'
import './App.css'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

function App() {
  const boxRef = useRef(null)

  
  const {contextSafe} = useGSAP() //it helps in memory management like tera kamm hoga ya tum chalejaoo
  const rotateBox = contextSafe(()=>{
    gsap.to(boxRef.current,{
      
      duration:1,
       
    });
      
    })
 

  return (
    <>
      <main className="h-[100vh] w-[100vw] bg-black flex items-center justify-center p-5   flex-col ">
        <button onClick={rotateBox} className='py-3 px-10 text-white rounded-2xl bg-transparent font-bold text-2xl cursor-pointer border-2 border-white my-20'>Animate</button>
        <div ref={boxRef} className="box h-72 w-72 rounded-xl bg-gradient-to-r from-pink-400 to-pink-800 flex items-center justify-center
        ">Box</div>
      </main>
    </>
  )
}

export default App
