import React, { useState } from 'react'

function ScheduleTiel({data, btmIndex, active, setActive}) {
      
   return (
        <button onClick={()=>setActive(btmIndex)} className={`${active == btmIndex ? 'bg-buttomColor' : 'bg-sky-200 '} py-6 rounded-lg  h-[55px] w-[90px] md:max-w-[300px] flex flex-col justify-center items-center hover:bg-buttomColor`}>
            <p className=' text-sm font-thin'>{data.date}</p>
            <p className=' text-sm font-light'>{data.numbAppointments} Vagas</p>
        </button>
  )
}

export default ScheduleTiel