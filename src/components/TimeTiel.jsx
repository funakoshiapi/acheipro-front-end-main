import React from 'react'

function TimeTiel({dateIndex, active, setActive, availability}) {
   return (
       <>

       { availability.map((timeSlot, slotIndex) => (
        
        dateIndex == slotIndex ?
        timeSlot.timeSlots.map((time, timeIndex) => (
          <button key={timeIndex} onClick={()=> setActive(timeIndex)} className={ `${active == timeIndex ? 'bg-buttomColor' : 'bg-green-100'}  mr-5 py-6 rounded-lg  h-[45px] w-[90px] md:w-[80px] flex flex-col justify-center items-center hover:bg-buttomColor`}>
            <p className=' font-thin text-sm hover:font-bold'>{time}</p>
          </button>



        ))

        :
        (null)

       ))
       
       
       

       }
  
       </>

   )


}

export default TimeTiel