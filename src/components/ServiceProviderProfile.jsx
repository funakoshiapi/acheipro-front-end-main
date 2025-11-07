import React, { useState, useEffect, Fragment, useContext } from 'react';
import styles from '@src/style';
import { demoProfile } from '@src/constants';
import { ServiceProviderPicture, SelectField, ScheduleTiel, TimeTiel, Navbar} from '.';
import { arrowLeftIcon, arrowRightIcon } from '@src/assets';
import { dataServiceFocus } from '@src/constants';
import {Route, Link, Routes, useParams} from 'react-router-dom';
import { CompaniesContext } from '@src/context/appContext';
import axios from 'axios';
import { Dialog, Transition, Listbox } from '@headlessui/react';
import { CheckIcon, XMarkIcon  } from '@heroicons/react/24/outline';
import { UserCircleIcon } from '@heroicons/react/24/outline';
import { useNavigate} from 'react-router-dom'


function ServiceProviderProfile() {
    
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

    useEffect(() => {
        
        async function getCompanyData(id)
        {   
            axios.all([
                axios.get(`${import.meta.env.VITE_APP_API_URL}/api/companies/${id}`, 
                {
                 headers:{
                   "Content-Type" : "application/json"
                 }
                }
                ), 
                axios.get(`${import.meta.env.VITE_APP_API_URL}/api/companies/data/${id}`, 
                {
                 headers:{
                   "Content-Type" : "application/json"
                 }
                })
              ])
              .then(axios.spread((response1, response2) =>{

                const joinData = {
                    ... response1.data,
                    description : response2.data.companyDescription,
                    mission : response2.data.companyMission
                }
            
                setCompany(joinData);

              }))
            .catch(function(error){
               if(error.response)
               {
                 console.error(error.response.status);
               }
               else if (error.request) {
                 console.error(error.request);
               } 
               else {
                 console.error('Error', error.message);
               }
               navigate('*');
              });
        }
        
        getCompanyData(params.id);

    },[]);


    
    const [open, setOpen] = useState(false);
    const [activeTime, setActiveTime] = useState("");
    const [activeDate, setActiveDate] = useState("");
    const [company, setCompany] = useState();
    const params = useParams();
    const _companiesContext = useContext(CompaniesContext);

    const [topic, setTopic]= useState("");
    const [firstName, setFirstName]= useState("");
    const [lastName, setLastName]= useState("");
    const [phone, setPhone]= useState("");
    const [email, setEmail]= useState("");
    const [message, setMessage]= useState("");

    const [success, setSuccess]= useState(false);
    const [failed, setFailed]= useState(false);

    async function sendForm(){
        if( topic !== '' && firstName  !== '' && lastName  !== '' && phone  !== '' && email  !== '' && message  !== '' )
        {

            await axios.post(`${import.meta.env.VITE_APP_API_URL}/api/email/sendemail`, 
            {
                companyId: params.id,
                topic: topic,
                firstName: firstName,
                lastName: lastName,
                phoneNumber: phone,
                email: email,
                message: message,
                interest: company.industry,
                recipientCompanyName: company.name,
                recipientCompanyEmail: company.email
            },
            {
             headers:{
               "Content-Type" : "application/json"
             }
            }
            ).then(function(response){
                setSuccess(true);
            })
            .catch(function(error){
               if(error.response)
               {
                setFailed(true);
               }
               else if (error.request) {
                 // The request was made but no response was received
                 // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
                 // http.ClientRequest in node.js
                 console.error(error.request);
       
               } else {
                 // Something happened in setting up the request that triggered an Error
                 console.error('Error', error.message);
               }
           
            });
        }
        else{
            setFailed(true);
        }

    }

    function clearValues(){
        
        setTopic("");
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
        setMessage("");


    }

    return (
            <>
            
            <div className={`${styles.paddingX} ${styles.flexCenter}`}>
                <div className={`${styles.boxWidth} bg-headerColor`}>
                    <Navbar />
                </div>
            </div>

            {
            company !== undefined ?
            <>
            <div className='flex flex-col'>
                <div className={`flex bg-headerColor ${styles.flexStart} border-b`}>
                    <div className={`${styles.boxWidth} bg-headerColor`}>
                        <div className=' flex flex-col justify-between items-center w-full'>
                            <ServiceProviderPicture data={company} />
                        </div>
                    </div>
                </div>
             
                <div className={`flex flex-col md:flex-row bg-white border-b justify-center items-center`}>
                    <div className={`max-w-[900px]`}>
                        <div className='flex flex-col mx-5'>
                            <h1 className='mt-2 text-lg md:text-2xl  mb-4 text- font-semibold'>Entre em contacto com {company.name.toUpperCase()}, é totalmente gratuito</h1>
                            <p className='text-sm md:text-base font-light mb-3'>{company.name.toUpperCase()} é parceiro na AcheiPro.</p>
            
                            <div className='flex flex-col md:flex-row  rounded-lg py-2 '>
                                <input onChange={(e) => setTopic(e.target.value)} placeholder='Tópico' className=' border rounded-lg mb-4 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:h-12  px-2 py-3' />
                            </div>
                            <div className='flex flex-col md:flex-row  rounded-lg py-2 '>
                                <input onChange={(e) => setFirstName(e.target.value)} placeholder='Nome' className=' border rounded-lg mb-4 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:h-12  px-2 py-3' />
                            </div>
                            <div className='flex flex-col md:flex-row  rounded-lg py-2 '>
                                <input onChange={(e) => setLastName(e.target.value)} placeholder='Sobrenome' className=' border rounded-lg mb-4 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:h-12  px-2 py-3' />
                            </div>
                            <div className='flex flex-col md:flex-row  rounded-lg py-2'>
                                <input onChange={(e) => setPhone(e.target.value)} placeholder='Telefone' className=' border rounded-lg mb-4 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:h-12  px-2 py-3' />
                            </div>
                            <div className='flex flex-col md:flex-row  rounded-lg py-2'>
                                <input onChange={(e) => setEmail(e.target.value)} placeholder='Email' className=' border rounded-lg mb-4 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:h-12  px-2 py-3' />
                            </div>

                            <div className='flex flex-col rounded-lg py-2 '>
                                <textarea onChange={(e) => setMessage(e.target.value)} id="message" rows="4" className="flex p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500" placeholder="Menssagem opcional..."></textarea>
                            </div>

                        </div>

                        <div className={` flex w-full mb-1 justify-center items-center mt-8`}>
                            <button onClick={()=> sendForm()} className=" w-full md:w-[200px] bg-buttomColor p-3 mx-6 bg- border rounded-lg hover:bg-buttomFocus">Contactar</button>
                        </div>
                    </div>

                 {/*
                    // booking sytem
                    <div className=" max-w-[800px] mb-6">

                        <div className='flex mt-3 mb-1 justify-center items-cente'>
                            <button className='mr-5'>
                                <img src={arrowLeftIcon} alt='anterior' className='w-[90px] h-[90px] '></img>
                            </button>
                            <div className='mt-7'> Oct 22 - Oct 26</div>
                            <button className='ml-5'>
                                <img src={arrowRightIcon} alt='seguinte' className='w-[90px] h-[90px] '></img>
                            </button>
                        </div>
                        <div className='flex mt-3 mb-1 justify-center items-cente'>
                            <h1 className=' underline mt-2 text-lg md:text-lg  text- font-light'>Selecione uma data disponivel</h1>
                        </div>

                        <div className={` max-w-[300px] md:max-w-[800px] mt-3 flex flex-row overflow-x-auto  bg-white md:grid md:grid-cols-5 md:grid-rows-2 md:gap-x-[10px] md:gap-y-[10px] gap-x-[20px] mx-5 md:mx-[200px]`}>
                            {demoProfile.availability.map((value, index) => (
                                <div key={index} className='flex max-w-[400px] md:max-w-[800px]' >
                                    <ScheduleTiel data={value} setOpen={setOpen} btmIndex={index} active={activeDate} setActive={setActiveDate} />
                                </div>
                            ))}
                        </div>


                        <div className={`flex mt-3 mb-1 justify-center items-cente`}>
                            <h1 className=' underline mt-2 text-lg md:text-lg  text- font-light'>Selecione um horario disponivel</h1>
                        </div>
                        <div className=" max-w-[300px] md:max-w-[800px] mt-3 flex flex-row overflow-x-auto  bg-white grid-rows-1 md:gap-x-[10px] md:gap-y-[10px] gap-x-[20px] mx-5 md:mx-[80px]">
                            <div className='flex'>
                                <TimeTiel dateIndex={activeDate} active={activeTime} setActive={setActiveTime} availability={demoProfile.availability} />
                            </div>
                        </div>

                        <div className={` flex w-full mb-1 justify-center items-center mt-8`}>
                            <button className=" w-full md:w-[200px] bg-buttomColor p-3 mx-6 bg- border rounded-lg hover:bg-buttomFocus">Agendar</button>
                        </div>

                    </div> */}
                </div>
            </div> 
                                
            <div className="bg-white">
                <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8 ">
                    <div className="mx-auto max-w-2xl text-center mb-8">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            {company.name.toUpperCase()}
                        </h2>
                    </div>
                    <div className='m-4 md:ml-[11rem] md:mr-[11rem]  '>
                        <div className='flex flex-col justify-start items-start mb-8'>
                            <p className='font-bold mr-1'>Nome da Empresa:</p>
                            <p className=' text-gray-600'>{company.name.toUpperCase()}</p>
                        </div>
                        <div className="relative">
                            <div className="inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                        </div>
                        <div className='flex flex-col justify-start items-start mb-8 mt-8'>
                            <p className='font-bold mr-1'>Setor de Atuação:</p>
                            <p className=' text-gray-600'>{company.industry}</p>
                        </div>
                        <div className="relative">
                            <div className="inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                        </div>
                        <div className='flex flex-col justify-start items-start mt-8 mb-8'>
                            <p className='font-bold mr-1'>Descricao da Empresa:</p>
                            <p className='leading-8 text-gray-600'>{company.description}</p>
                        </div>
                        <div className="relative">
                            <div className="inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                        </div>
                        <div className='flex flex-col  justify-start items-start mt-8 mb-8'>
                            <p className='font-bold mr-1'>Os nossos serviços:</p>
                            <p className='leading-8 text-gray-600'>{company.mission}</p>
                        </div>
                        <div className="relative">
                            <div className="inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                        </div>
                        <div className='flex flex-col justify-start items-start mt-8 mb-8'>
                            <p className='font-bold mr-1'>Localização:</p>
                            <p className='leading-8 text-gray-600'>{company.fullAddress.toUpperCase()}</p>
                        </div>
                        <div className="relative">
                            <div className="inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                        </div>
                        <div className='flex flex-col justify-start items-start mt-8 mb-8'>
                            <p className='font-bold mr-1'>Entre em Contato Conosco:</p>
                            <p className='leading-8 text-gray-600'>Telefone: {company.telephone}</p>
                            <p className='leading-8 text-gray-600'>Email: {company.email.toLowerCase()}</p>
                            <p className='text-md leading-8 text-gray-600'>
                            Website:
                             {" "} <a className='underline decoration-1 ' href={company.website.toLowerCase()}>{company.website.toLowerCase()}</a>
                            </p>
                           
                        </div>

                    </div>
                </div>
            
            </div>
            </>
            :
            null

            } 

            <Transition.Root show={success} as={Fragment}>
                  <Dialog as="div" className="relative z-10" onClose={setSuccess}>
                    <Transition.Child
                      as={Fragment}
                      enter="ease-out duration-300"
                      enterFrom="opacity-0"
                      enterTo="opacity-100"
                      leave="ease-in duration-200"
                      leaveFrom="opacity-100"
                      leaveTo="opacity-0"
                    >
                      <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
                    </Transition.Child>

                    <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                      <div className="flex min-h-screen items-center justify-center p-4 text-center sm:items-center sm:p-0">
                        <Transition.Child
                          as={Fragment}
                          enter="ease-out duration-300"
                          enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                          enterTo="opacity-100 translate-y-0 sm:scale-100"
                          leave="ease-in duration-200"
                          leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                          leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                        >
                          <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-sm sm:p-6">
                            <div>
                              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                                <CheckIcon className="h-6 w-6 text-green-600" aria-hidden="true" />
                              </div>
                              <div className="mt-3 text-center sm:mt-5">
                                <Dialog.Title as="h3" className="text-base font-semibold leading-6 text-gray-900">
                                  Mensagem Foi Enviada Com Sucesso
                                </Dialog.Title>
                                <div className="mt-2">
                                  <p className="text-sm text-gray-500">
                                    O provedor de serviço entrará em contacto consigo.
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="mt-5 sm:mt-6">
                              <button
                                type="button"
                                className="inline-flex w-full justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                onClick={() => setSuccess(false)}
                              >
                                Fechar
                              </button>
                            </div>
                          </Dialog.Panel>
                        </Transition.Child>
                      </div>
                    </div>
                  </Dialog>
                </Transition.Root> 

                <Transition.Root show={failed} as={Fragment}>
                  <Dialog as="div" className="relative z-10" onClose={setFailed}>
                    <Transition.Child
                      as={Fragment}
                      enter="ease-out duration-300"
                      enterFrom="opacity-0"
                      enterTo="opacity-100"
                      leave="ease-in duration-200"
                      leaveFrom="opacity-100"
                      leaveTo="opacity-0"
                    >
                      <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
                    </Transition.Child>

                    <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                      <div className="flex min-h-screen items-center justify-center p-4 text-center sm:items-center sm:p-0">
                        <Transition.Child
                          as={Fragment}
                          enter="ease-out duration-300"
                          enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                          enterTo="opacity-100 translate-y-0 sm:scale-100"
                          leave="ease-in duration-200"
                          leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                          leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                        >
                          <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-sm sm:p-6">
                            <div>
                              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                                <XMarkIcon className="h-6 w-6 text-red-600" aria-hidden="true" />
                              </div>
                              <div className="mt-3 text-center sm:mt-5">
                                <Dialog.Title as="h3" className="text-base font-semibold leading-6 text-gray-900">
                                  Mensagem Não Foi Enviada
                                </Dialog.Title>
                                <div className="mt-2">
                                  <p className="text-sm text-gray-500">
                                    Verifique que o formulario esta preenchido
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="mt-5 sm:mt-6">
                              <button
                                type="button"
                                className="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                onClick={() => setFailed(false)}
                              >
                                Fechar
                              </button>
                            </div>
                          </Dialog.Panel>
                        </Transition.Child>
                      </div>
                    </div>
                  </Dialog>
                </Transition.Root>            
        </>

    )
}

export default ServiceProviderProfile