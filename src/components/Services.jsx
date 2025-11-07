import React from 'react'
import { lawIcon } from '@src/assets'

function Services({data}) {
  return (
    <div className=" border md:hover:-translate-y-4 ease-in-out duration-300 space-y-[2px] w-full flex flex-col justify-between items-center bg-white rounded overflow-hidden shadow-md py-7 cursor-pointer">

      <div className="justify-center inline-block bg-gray-200 rounded-full  py-1 text-sm font-semibold text-gray-700 w-1/2 max-h-full m-auto mb-5" >
        <img className=" flex object-scale-down  max-h-full m-auto" src={data.icon} alt="Sunset in the mountains" />
      </div>

      <div className=" justify-center flex font-ligth text-sm md:text-lg m-7">
        {data.service}
      </div>

    </div>
  )
}

export default Services