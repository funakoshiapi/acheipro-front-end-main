import logoUrl from '@src/assets/logo6.svg?url';
import React, { useEffect, useState } from 'react';
import { useNavigate} from "react-router-dom";
import axios from 'axios';



export default function Login() {
    
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

    const navigate = useNavigate();
    const [userName, setUsername] = useState('');
    const [password, setPassWord] = useState('');
    const [unauthorized, setUnauthorized] = useState(false);
    const [loginCredential, setLoginCredential] = useState(true);

    const axiosInstance = axios.create();

    async function loginUser(){
     
      setLoginCredential( userName === "" || password === "" ? false : true)
      
      if(loginCredential){

       setUnauthorized(false);
       await axiosInstance.post(`${import.meta.env.VITE_APP_API_URL}/api/authentication/login`, 
       {
          userName : userName,
          password : password,
       },
       {
        headers:{
          "Content-Type" : "application/json"
        }
       }
       ).then(function(response){
          localStorage.setItem("access", response.data.accessToken);
          localStorage.setItem("refresh", response.data.refreshToken);
          localStorage.setItem("username", userName);

       })
       .catch(function(error){
          if(error.response)
          {
            if(error.response.status == "401")
            {
              setUnauthorized(true);
            }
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

       if(localStorage.getItem('username') != null)
       {
        await axios.get(`${import.meta.env.VITE_APP_API_URL}/api/companies/user?userName=${localStorage.getItem('username')}`,
        {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("access")}`
            }
        }
    ).then(async function (response) {

        if(response.data.companyId !== null)
        {
            localStorage.setItem('companyId', response.data.companyId);
        }
        navigate('/dashboard');
    })
        .catch(function (error) {
            if (error.response) {
                if (error.response.status === 401) {
                    navigate("/login");
                }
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
    }

    return (
      <>
        <div className="flex h-screen min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <img
              className="mx-auto h-[8rem] w-auto cursor-pointer"
              src= {logoUrl}
              alt="Your Company"
              onClick={()=> navigate("/")}
            />
          </div>
  
          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <div className="space-y-6">
              <div>
                <label htmlFor="userName" className="block text-sm font-medium leading-6 text-gray-900">
                  Nome de Usuario:
                </label>
                <div className="mt-2">
                  <input
                    id="username"
                    name="username"
                    type="username"
                    onChange={(e) => setUsername(e.target.value)}
                    className="block px-2 w-full rounded-md border py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
  
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
                    Palavra-chave:
                  </label>
                  <div className="text-sm">
                    <button onClick={()=> navigate('/recuperar-chave')} className="font-semibold text-sky-800 hover:text-sky-600">
                      Esqueceu a sua palavra-chave?
                    </button>
                  </div>
                </div>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    onChange={(e)=> setPassWord(e.target.value)}
                    className="border block px-2 w-full rounded-md py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              {
                unauthorized ? 
                <div className='flex justify-center'>
                <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-sm font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                  Nome de usario ou plavra-chave esta incorrecta
               </span>
               </div>
               :
               null
              }

              {
                  !loginCredential ? 
                  <div className='flex justify-center'>
                      <span className="inline-flex items-center  rounded-full bg-red-50 px-2 py-1 text-sm font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                      Por favor insirá o nome de usuario e palavra-chave 
                    </span>
                  </div>

               :
               null
              }
              
              <div>
                <button
                  className="flex w-full justify-center rounded-md bg-sky-800 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  onClick={ () => loginUser() }
               >
                  Login
                </button>
              </div>
            </div>
  
            <p className="mt-10 text-center text-sm text-gray-500">
              <button  className="font-semibold leading-6 text-sky-800 hover:text-sky-600" onClick={()=> navigate("/registrar")}>
                Ainda nao tem conta?{' '}
              </button>
            </p>
          </div>
        </div>
      </>
    )
  }
  