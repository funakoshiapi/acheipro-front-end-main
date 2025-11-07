





<Modal open={open} onClose={() => setOpen(false)}>
<div className='text-center max-w-[330px] md:max-w-[800px] h-full'>
        <div className='mx-auto text-black'>
            <h3 className='text-lg font-black text-gray-800'>
                Testing modal for now
            </h3>
            <div className='flex mt-3 mb-1 justify-center items-cente'>
                <h1 className=' underline mt-2 text-lg md:text-lg  text- font-light'>Selecione o horario disponivel para o seu agendamento</h1>
            </div>
            <div className=" mb-7 max-w-[650px] mt-9 flex flex-row overflow-x-auto  bg-white grid-rows-1 md:gap-x-[10px] md:gap-y-[10px] gap-x-[20px] mx-5 md:mx-[80px]">
                {demoProfile.availability.map((value, index) => (
    
                    <div className='flex '>
                        <TimeTiel key={index} data={value} btmIndex={index} active={active} setActive={setActive}/>
                    </div>
                ))}
            </div>
                <div className=' rounded-lg py-3 border mb-3'>
                        <SelectField data ={dataServiceFocus}/>
                </div>
                <div className='flex flex-col md:flex-row  rounded-lg py-4 '>
                    <input placeholder='Nome' className='mr-0 md:mr-4 border rounded-lg mb-5 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:w-1/2 md:h-12  px-2 py-3'/>
                    <input placeholder='Sobrenome' className=' border rounded-lg mb-2 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:w-1/2 md:h-12  px-2 py-3'/>
                </div>
                <div className='flex flex-col md:flex-row  rounded-lg '>
                    <input placeholder='Email' className=' border rounded-lg mb-4 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:h-12  px-2 py-3'/>
                </div>
                
                <div className='flex flex-col rounded-lg py-4 '>  
                    <textarea id="message" rows="4" className="flex p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500" placeholder="Menssagem opcional..."></textarea>
                </div>
            
        </div>
        <div className='flex flex-col gap-4 w-full justify-center items-center'>
            <button class=" w-full bg-buttomColor hover:bg-yellow-100 text-black font-bold py-3 px-4 rounded-full border-">
                    Agendar
            </button>
            <button onClick={()=>setOpen(false)} className="w-full bg-white hover:bg-gray-100 text-black font-bold py-2 px-4 rounded-full border-2">
                    Cancelar
            </button>
        </div>
</div>

</Modal>