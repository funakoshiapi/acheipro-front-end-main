import React from 'react'

function Modal({open, onClose, children}) {
  return (
    <div onClick={onClose} className={`
    fixed w-full h-[39rem] md:h-full  flex justify-center items-center transaction-colors
        ${open ? "visible backdrop-blur-sm bg-black/10" : "invisible"}
    `}>
        {/* modal */}
        <div onClick={(e)=> e.stopPropagation()} className= {` bg-white rounded-xl shadow p-6 transiton-all
            ${open ? "scale-100 opacity-100" : "scale-125 opacity-0" }
        `}>
            {children} 

        </div>



    </div>
  )
}

export default Modal