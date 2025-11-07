import React, { useState, useEffect } from 'react'
import { closeIcon } from '@src/assets'

function SelectField({data, setInput, queryParam}) {
    useEffect(() =>{
        setSelected(queryParam);
    },[]);

    const [toggle, setToggle] = useState(false);
    const [selected, setSelected] = useState("");
    

    function handleSelect(value, event)
    {
        event.stopPropagation()
        setSelected(value);
        setInput(value);
        setToggle((prev)=>(!prev))
    }

    function removeSelected(e)
    {
        setSelected("");
        setInput("");
    }

    function handleTogle(event)
    {
        event.stopPropagation()
        setToggle((prev)=>(!prev))
    }

  return (
        <div className=' flex flex-col justify-center items-center w-full'>
            <div className='flex flex-col'>
                <div className='flex flex-row w-full md:border-r-0 border-b-0 md:border-b-0 py-5 md:px-0 md:py-0'>
                    <button onClick={(event)=> handleTogle(event)}  className={` ${selected == "" || selected == null ? 'visible' : 'hidden'} flex flex-row text-gray-400 items-center`}>
                        {data.name}
                    </button>
                    <div className='flex flex-row  w-full justify-center items-center m-2'>
                        {selected}
                    </div>

                    <button className='flex flex-row justify-center items-center' onClick={(e)=> removeSelected(e) } >
                            <img  src={closeIcon} alt="arrowDown" className={`${selected == "" || selected == null ? 'hidden' : 'visible'} w-[55px] h-[40px] md:w-[55px] md:h-[40px] mt-3`} />
                    </button>

                </div>
                <div onMouseLeave={()=> setToggle(false)} className={` ${toggle ? 'flex flex-col absolute':'hidden'} border-r border-l border-b bg-white w-[50%] md:w-1/4 h-ful justify-center items-center mt-7 `}>
                {data.list.map((value, index)=>(
                    <div key={index} className='z-[100] items-center w-full flex  h-full hover:font-bold hover:bg-sky-300 px-2' onClick={(event)=>handleSelect(value.toString(), event)}>
                        {value}
                    </div>
                ))}
            </div>
            </div>

        </div>
    
  )
}

export default SelectField