import React, { useState, Fragment, useEffect } from 'react';
import styles from '@src/style';
import { Navbar } from '.';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { Dialog, Transition } from '@headlessui/react';
import { CheckIcon } from '@heroicons/react/24/outline';





export function Registration() {

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [sirname, setSirname] = useState('');
  const [password, setPassWord] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [errorResponse, setErrorResponse] = useState('');
  const [statusCode, setStatusCode]= useState('');
  const navigate = useNavigate();


  async function register() {

    setStatusCode('');

    await axios.post(`${import.meta.env.VITE_APP_API_URL}/api/authentication`,
      {
        firstName: name,
        lastName: sirname,
        userName: username,
        password: password,
        email: email,
        phoneNumber: phone,
        roles: [
          "user"
        ]
      },
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    )
    .then(function(response){
       if(response.status == "201")
       {
        setOpen(true);
       }
    })
      .catch(function (error) {
        if (error.response) {
          setErrorResponse(error.response.data);
          setStatusCode(error.response.status);
          console.error(error);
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

  function badRequest (errorResponse){
      
      if(errorResponse.DuplicateEmail)
      {
         return(
          
          errorResponse.DuplicateEmail.map((response) =>
          
          <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-m font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
           {response}
          </span>
          )
          )

      }

      if(errorResponse.DuplicateUserName)
      {
         return(
          
          errorResponse.DuplicateUserName.map((response) =>
          
          <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-m font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
           {response}
          </span>
          
          )
       
         )

      }
      if(errorResponse.PasswordTooShort)
      {
         return(
          
          errorResponse.PasswordTooShort.map((response) =>
          
          <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-m font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
           {response}
          </span>
          
          )
       
         )

      }

      if(errorResponse.PasswordRequiresDigit)
      {
         return(
          
          errorResponse.PasswordRequiresDigit.map((response) =>
          
            <span className="inline-flex items-center rounded-full bg-red-50 px-9 py-1 text-m font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
              {response}
            </span>
          
          )
       
         )

      }

    
    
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
          <section id="registration" className={`flex  flex-col ${styles.paddingY}`}>
            <div className={`flex-1 ${styles.flexCenter} flex-col xl:px-0 sm:px-16 px-6`}>

              <div className="space-y-12 sm:space-y-16">
                <div>

                  <h2 className="text-base font-semibold leading-7 text-gray-900">Registrar</h2>
                  <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-600">
                    Registrar a sua empresa na AcheiPro deixa-te conectado com o mundo digital
                  </p>

                  <div className=" sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:py-6">
                    <label htmlFor="first-name" className="block text-sm font-medium leading-6 text-gray-900 sm:pt-1.5">
                      Nome
                    </label>
                    <div className="mt-2 sm:col-span-2 sm:mt-0">
                      <input
                        type="text"
                        name="first-name"
                        id="first-name"
                        autoComplete="given-name"
                        onChange={(event) => setName(event.target.value)}
                        className="p-4 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                      />
                      {errorResponse.FirstName ? <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                        {errorResponse.FirstName}
                      </span> : null}
                    </div>

                  </div>

                  <div className="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:py-6">
                    <label htmlFor="last-name" className="block text-sm font-medium leading-6 text-gray-900 sm:pt-1.5">
                      Sobrenome
                    </label>
                    <div className="mt-2 sm:col-span-2 sm:mt-0">
                      <input
                        type="text"
                        name="last-name"
                        id="last-name"
                        autoComplete="family-name"
                        onChange={(event) => setSirname(event.target.value)}
                        className=" p-4 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
                      />
                      {errorResponse.LastName ? <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                        {errorResponse.LastName}
                      </span> : null}
                    </div>
                  </div>

                  <div className="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:py-6">
                    <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900 sm:pt-1.5">
                      Email
                    </label>
                    <div className="mt-2 sm:col-span-2 sm:mt-0">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        onChange={(event) => setEmail(event.target.value)}
                        className="p-4 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-md sm:text-sm sm:leading-6"
                      />
                      {errorResponse.Email ? <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                        {errorResponse.Email}
                      </span> : null}
                    </div>
                  </div>

                  <div className="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:py-6">
                    <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900 sm:pt-1.5">
                      Nome de Usuario
                    </label>
                    <div className="ml-1 mt-2 sm:col-span-2 sm:mt-0">
                      <input
                        id="username"
                        name="username"
                        type="username"
                        autoComplete="username"
                        onChange={(event) => setUsername(event.target.value)}
                        className="p-4 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-md sm:text-sm sm:leading-6"
                      />
                      {errorResponse.UserName ? <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                        {errorResponse.UserName}
                      </span> : null}
                    </div>
                  </div>

                  <div className="m-1 sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:py-6">
                    <label htmlFor="phone" className="block text-sm font-medium leading-6 text-gray-900 sm:pt-1.5">
                      Telefone
                    </label>
                    <div className="ml-1 mt-2 sm:col-span-2 sm:mt-0">
                      <input
                        id="phone"
                        name="phone"
                        type="phone"
                        autoComplete="phone"
                        onChange={(event) => setPhone(event.target.value)}
                        className="p-4 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-md sm:text-sm sm:leading-6"
                      />
                      {errorResponse.PhoneNumber ? <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                        {errorResponse.PhoneNumber}
                      </span> : null}
                    </div>
                  </div>

                  <div className="m-1 sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:py-6">
                    <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900 sm:pt-1.5">
                      Password
                    </label>
                    <div className="ml-1 mt-2 sm:col-span-2 sm:mt-0">
                      <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="password"
                        onChange={(event) => setPassWord(event.target.value)}
                        className="p-4 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-md sm:text-sm sm:leading-6"
                      />
                      {errorResponse.Password ? <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                        {errorResponse.Password}
                      </span> : null}
                    </div>
                  </div>
                </div>

                <Transition.Root show={open} as={Fragment}>
                  <Dialog as="div" className="relative z-10" onClose={setOpen}>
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
                                  O Seu Registo Foi Efectuado Com Sucesso
                                </Dialog.Title>
                                <div className="mt-2">
                                  <p className="text-sm text-gray-500">
                                    Faça o login para completar a informacão sobre a sua empresa !
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="mt-5 sm:mt-6">
                              <button
                                type="button"
                                className="inline-flex w-full justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                onClick={() => navigate("/login")}
                              >
                                Login
                              </button>
                            </div>
                          </Dialog.Panel>
                        </Transition.Child>
                      </div>
                    </div>
                  </Dialog>
                </Transition.Root>

              </div>

              {
                
                statusCode == "400" ?
                badRequest(errorResponse)
                :
                null

              }

              <div className="mt-6 flex items-center justify-end gap-x-6">
                <button type="button" className="text-sm font-semibold leading-6 text-gray-900" onClick={() => navigate("/")}>
                  Cancelar
                </button>
                <button
                  onClick = {() => register()}
                  className="inline-flex justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  Registrar
                </button>
              </div>

            </div>
          </section>
        </div>
      </div>

    </div>
  )
}