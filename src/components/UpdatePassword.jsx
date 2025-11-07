import logoUrl from '@src/assets/logo6.svg?url';
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import axios from 'axios';


export default function UpdatePassword() {
   
    useEffect(() => {
        window.scrollTo(0, 0)
      }, [])
      
    const params = useParams();
    const [password, setPassword] = useState("");
    const [warning, setWarning] = useState(false);
    const [validEmail, setValidEmail] = useState(true);
    const [prompt, setPrompt] = useState(false);
    const [requestId, setRequestId] = useState();
    const [email, setEmail] = useState();


    const navigate = useNavigate();

    async function submite() {

        if (password === "" || password === null) {
            setWarning(true);
        }
        else{

            setWarning(false);     
            setValidEmail(true);
            await axios.post(`${import.meta.env.VITE_APP_API_URL}/api/authentication/passwordUpdate?requestId=${requestId}`,
                {

                    email: email,
                    password: password,

                },
            )
                .then(function (response) {
                    if(response.status == "200")
                    { 
                        navigate('/login');
                    }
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

        setPassword(e.target.value)
    }

    useEffect(()=>{

        setRequestId(params.id === null ? "" : params.id);

        setEmail(params.text === null ? "" : params.text);
        

    },[])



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
                        <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
                            Nova Palavra-Chave
                        </label>
                        <div className="mt-2">
                            <input
                                type='password'
                                required placeholder="palavra-chave"
                                onChange={(e) => handleInput(e)}
                                className="block px-2 w-full rounded-md border py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                            />
                        </div>
                    </div>

                    {
                        warning ?
                            <div className='flex justify-center'>
                                <span className="inline-flex items-center  rounded-full bg-red-50 px-2 py-1 text-sm font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                                    Por favor insira uma nova palavra-chave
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
                        onClick={()=> submite()}
                            className="flex w-full justify-center rounded-md bg-sky-800 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                        >
                            Recuperar Palavra-Chave
                        </button>
                    
                </div>
            </div>
        </div>
    );
}