import React, {useEffect, useContext, useState } from 'react'
import styles from '@src/style'
import { Searcher } from '.'
import { profile, demoFeed, dataServiceFocus,demoProfile } from '@src/constants'
import { ServiceProviderPicture, Modal, SelectField, TimeTiel, Navbar } from '.'
import { useNavigate} from 'react-router-dom'
import {CompaniesContext} from '../context/appContext';
import axios from 'axios';
import Pagination from './Pagination'


function SearchResult() {
    
    useEffect(() => {
        window.scrollTo(0, 0)
      }, [])

    const [open, setOpen] = useState(false);
    const [activeTime, setActiveTime] = useState('');
    const [activeDate, setActiveDate] = useState('');
    
    const navigate = useNavigate();
    const _companiesContext = useContext(CompaniesContext);
   // const companies = _companiesContext.companies;
    const pagination = JSON.parse(localStorage.getItem("pagination"));


    function handleDateSection(index)
    {
        setOpen(true);
        setActiveDate(index);

    }
    return (
        
        <div className='flex flex-col'>
        <div className={`${styles.flexCenter}`}>
          <div className={`w-full bg-headerColor`}>
            <Navbar />
          </div>
        </div>
            <div className={`bg-headerColor ${styles.flexStart}`}>
                <div className={`${styles.boxWidth}`}>
                    <section id="searchResult" className={`flex  flex-col ${styles.paddingY}`}>
                        <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}>
                            <div className='flex flex-col justify-between items-center w-full'>
                                <Searcher />

                            </div>
                        </div>
                    </section>
                </div>
            </div>

            <div className={`bg-headerColor ${styles.flexStart} border-b`}>
                <div className={`${styles.boxWidth}`}>
                    <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6  text-sm md:text-lg font-normal`}>
                        {pagination.TotalCount} prestadores de serviços ao seu dispor
                    </div>
                </div>
            </div>

             { 
               
               _companiesContext.companies.length === 0 ? null :

                <div className='justify-center items-center bg-white flex w-full flex-col'>
                {_companiesContext.companies.map((v, index) => (

                    <div key={index} className={`justify-center items-center bg-white flex flex-col md:flex-row w-full border-b `}>
                        <ServiceProviderPicture data={v} />

                       {/* <div className=" w-full md:w-[700px] items-center justify-center mb-6 ">
                            <div className="mt-9 flex flex-row overflow-x-auto  bg-white md:grid md:grid-cols-5 md:grid-rows-2 md:gap-x-[10px] md:gap-y-[10px] gap-x-[20px] mx-5 md:mx-[80px]">
                                {v.availability.map((value, index) => (
                                    <div className=''>
                                        <button onClick={()=> handleDateSection(index) } className='py-6 bg-sky-200 rounded-lg  h-[55px] w-[90px] md:w-[80px] flex flex-col justify-center items-center hover:bg-buttomColor'>
                                            <p className=' text-sm font-thin'>{value.date}</p>
                                            <p className=' text-sm font-light'>{value.numbAppointments} Vagas</p>
                                        </button>
                                    </div>
                                ))}

                            </div>
                                <div className={` flex w-full mb-1 justify-center items-center mt-4`}>
                                    <button onClick={()=>navigate("/profile")} className=" bg-white p-3 mx-6 bg- border rounded-lg hover:bg-slate-800 hover:text-white  ">Veja mais disponiblidades </button>
                                </div>
                        </div> */}
                    </div>
                ))}
             </div>
             
           }    
           <div>
           <Pagination pagination={pagination}/>
          </div>
           
            <Modal open={open} onClose={() => setOpen(false)}>
                <div className='text-center max-w-[330px] md:max-w-[800px] h-full ' >
                    <div className='mx-auto text-black'>
                        <h3 className='text-lg font-black text-gray-800'>
                            Agendamento
                        </h3>
                        <div className='flex mt-3 mb-1 justify-center items-cente'>
                            <h1 className=' underline mt-2 text-lg md:text-lg  text- font-light'>Selecione o horario disponivel para o seu agendamento</h1>
                        </div>
                        <div className=" max-w-[300px] md:max-w-[800px] mt-3 flex flex-row overflow-x-auto  bg-white grid-rows-1 md:gap-x-[10px] md:gap-y-[10px] gap-x-[20px] mx-5 md:mx-[80px]">
                            <div className='flex mt-7  mb-7'>
                                <TimeTiel dateIndex={activeDate} active={activeTime} setActive={setActiveTime} availability={demoProfile.availability} />
                            </div>
                        </div>
                        <div className=' rounded-lg py-3 border mb-3'>
                            <SelectField data={dataServiceFocus} />
                        </div>
                        <div className='flex flex-col md:flex-row  rounded-lg py-4 '>
                            <input placeholder='Nome' className='mr-0 md:mr-4 border rounded-lg mb-5 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:w-1/2 md:h-12  px-2 py-3' />
                            <input placeholder='Sobrenome' className=' border rounded-lg mb-2 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:w-1/2 md:h-12  px-2 py-3' />
                        </div>
                        <div className='flex flex-col md:flex-row  rounded-lg '>
                            <input placeholder='Email' className=' border rounded-lg mb-4 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:h-12  px-2 py-3' />
                        </div>

                        <div className='flex flex-col rounded-lg py-4 '>
                            <textarea id="message" rows="4" className="flex p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500" placeholder="Menssagem opcional..."></textarea>
                        </div>

                    </div>
                    <div className='flex flex-row md:flex-col gap-4 w-full justify-center items-center'>
                        <button className=" w-full bg-buttomColor hover:bg-yellow-100 text-black font-bold py-3 px-4 rounded-full border-">
                            Agendar
                        </button>
                        <button onClick={() => setOpen(false)} className="w-full bg-white hover:bg-gray-100 text-black font-bold py-2 px-4 rounded-full border-2">
                            Cancelar
                        </button>
                    </div>
                </div>

            </Modal>

        </div>



    )
}

export default SearchResult