import React, { useState, Fragment, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { Dialog, Transition, Listbox } from '@headlessui/react';
import { XMarkIcon  } from '@heroicons/react/24/outline';


export function DeleteAccount({open, setOpen})
{

    const navigate = useNavigate();

    async function DeleteProfile()
    {
        axios.delete(`${import.meta.env.VITE_APP_API_URL}/api/authentication?userName=${localStorage.getItem('username')}`,
        {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('access')}`,
            },
            data:{

                accessToken : localStorage.getItem('access'),
                refreshToken : localStorage.getItem('refresh')
            }
        })
        .then(response => {
            
            console.error(`Deleted post with ID ${postIdToDelete}`);
        })
        .catch(error => {
            localStorage.clear();
            setOpen(false);
            navigate('/login')
        console.error(error);
        });

        localStorage.clear();
        setOpen(false);
    }

    return(
    
    <Transition.Root show={open} as={Fragment}>
        <Dialog as="div" className="relative z-0" onClose={setOpen}>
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
                        Esta prestes a eliminar a sua conta e perfil de negócio
                      </Dialog.Title>
                      <div className="mt-2">
                        <p className="text-sm text-gray-500">
                          A sua conta e perfil sera eliminada de forma permanente
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 sm:mt-6">
                    <button
                      type="button"
                      className="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                      onClick={() => DeleteProfile()}
                    >
                      Eliminar
                    </button>

                    <button
                      type="button"
                      className="mt-4 inline-flex w-full justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                      onClick={() => setOpen(false)}
                    >
                      Cancelar
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
      )

}