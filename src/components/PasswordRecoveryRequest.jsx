import logoUrl from '@src/assets/logo6.svg?url';
import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';


export default function PasswordRecoveryRequest() {

    useEffect(() => {
        window.scrollTo(0, 0)
      }, [])

    const [email, setEmail] = useState("");
    const [warning, setWarning] = useState(false);
    const [validEmail, setValidEmail] = useState(true);
    const [prompt, setPrompt] = useState(false);
    const [password, setPassWord] = useState('');

    const navigate = useNavigate();

    async function submite() {

        if (email === "" || email === null) {
            setWarning(true);
        }
        else{

            setWarning(false);     
            setValidEmail(true);
            await axios.post(`${import.meta.env.VITE_APP_API_URL}/api/authentication/passwordUpdateRequest`,
                {

                    email: email,
                    password: password,

                },
            )
                .then(function (response) {
                    
                    if (response.status == "204") {
                        setValidEmail(false);
                    }
                    else{
                        setPrompt(true);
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
        


    



    }

    function handleInput(e) {
        if (warning) {
            setWarning(false);
        }
        if(!validEmail){
            setValidEmail(true);
        }

        setEmail(e.target.value)
    }



    return (
        <div className="flex h-screen min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <img
                    className="mx-auto h-[8rem] w-auto cursor-pointer"
                    src={logoUrl}
                    alt="Your Company"
                    onClick={() => navigate("/")}
                />
            </div>

            <div className={`mt-10 sm:mx-auto sm:w-full sm:max-w-sm ${prompt ? "hidden": "visible"}`} >
                <div className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                            Email
                        </label>
                        <div className="mt-2">
                            <input
                                type='email'
                                required placeholder="Seu email associado a conta..."
                                onChange={(e) => handleInput(e)}
                                className="peer block px-2 w-full rounded-md border py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            />
                            <div className='mt-3 flex justify-center invisible text-red-500 peer-placeholder-shown:!invisible peer-invalid:visible'>
                                <span className="inline-flex items-center  rounded-full bg-red-50 px-2 py-1 text-sm font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                                    Por favor introduza um email valido
                                </span>
                            </div>
                        </div>
                        <p className="text-center text-sm text-gray-500">
                            <button className="font-semibold leading-6 text-sky-800 hover:text-sky-600" onClick={() => navigate("/registrar")}>
                                Ainda nao tem conta?{' '}
                            </button>
                        </p>
                    </div>

                    {
                        warning ?
                            <div className='flex justify-center'>
                                <span className="inline-flex items-center  rounded-full bg-red-50 px-2 py-1 text-sm font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                                    Por favor insirá o seu email
                                </span>
                            </div>

                            :
                            null
                    }

                    {
                        !validEmail ?
                            <div className='flex justify-center'>
                                <span className="inline-flex items-center  rounded-full bg-red-50 px-2 py-1 text-sm font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                                    O email submetido não esta assoiciado com uma conta na Acheipro
                                </span>
                            </div>

                            :
                            null
                    }
                   
                        <button
                            className="flex w-full justify-center rounded-md bg-sky-800 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            onClick={() => submite()}
                        >
                            Recuperar Palavra-Chave
                        </button>
                    
                </div>
            </div>

            <div className={`justify-center  mt-10 sm:mx-auto sm:w-full sm:max-w-sm ${!prompt ? "hidden": "visible"}`}>
            <span className="inline-flex items-center  rounded-full bg-red-50 px-2 py-1 text-sm font-medium text-blue-700 ring-1 ring-inset ring-blue-600/10">
                 O email de recuperação de palavra chave foi envido com sucesso para {email}. Por favor verifique a sua inbox ou pasta spam .
            </span>
            <button 
            onClick={()=> navigate('/login')}
            className="mt-5 flex w-full justify-center rounded-md bg-sky-800 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
>               Voltar ao Login
            </button>
             </div>
        </div>
    );
}