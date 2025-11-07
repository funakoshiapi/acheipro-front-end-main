import React, { useContext, useState, useEffect } from 'react'
import { searchIcon} from '@src/assets'
import { SelectField } from '.'
import {dataServices, dataProvince, dataCity } from '@src/constants'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {CompaniesContext} from '../context/appContext';
import axios from 'axios'


function Searcher() {
   
  useEffect(() =>{
    
    setIndustry(searchParams.get('servico') === null ? "" : searchParams.get('servico'));
    setProvince(searchParams.get('provincia') === null ? "" : searchParams.get('provincia'));

    axios.get(`${import.meta.env.VITE_APP_API_URL}/api/companies?Industry=${searchParams.get('servico')}&Province=${searchParams.get('provincia')}`, 
    {
     headers:{
       "Content-Type" : "application/json"
     }
    }
    ).then(async function(response){
       const pagination = response.headers["x-pagination"]
       localStorage.setItem('pagination', pagination);
      _companiesContext.setCompanies(response.data);
       
    })
    .catch(function(error){
       if(error.response)
       {
         console.error(error.response.status);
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
    
    
  },[])
  
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [industry, setIndustry] = useState('');
  const [province, setProvince] = useState('');
  const [currentPage, setCurrentPage] = useState('');

  const _companiesContext = useContext(CompaniesContext);

  async function getCompanies(){
      axios.get(`${import.meta.env.VITE_APP_API_URL}/api/companies?Industry=${industry}&Province=${province}`, 
    {
     headers:{
      
     }
    }
    ).then(async function(response){
      const pagination = response.headers["x-pagination"]
      localStorage.setItem('pagination', pagination);
      _companiesContext.setCompanies(response.data);
    })
    .catch(function(error){
       if(error.response)
       {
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

  async function handleSearchButton(){
    await getCompanies();
    navigate(`/busca?servico=${industry}&provincia=${province}`);
    window.location.reload();
  }

  return (
    <div className='flex flex-col justify-between items-center w-full '>
      <div className='flex justify-between items-center w-full'>
        
        <div className='bg-white flex flex-col md:flex-row w-full mt-3 border-2 border-black rounded-lg items-center justify-center '>
            <div className=' bg-white h-1/2 flex flex-col  py-2 px-2 w-full rounded-lg md:flex-row  '>
                <SelectField data ={dataServices} setInput={setIndustry} queryParam={searchParams.get('servico')} />
                <SelectField data ={dataProvince} setInput={setProvince} queryParam={searchParams.get('provincia')}  />
                {/*<input placeholder='Cidade' className='mb-2 md:mb-0 text-s md:text-lg h-1/2 flex  w-full md:w-1/2 md:h-12  px-2 py-3 outline-none'/>*/}
            </div>
            <div className='p-2 md:p-0 w-full h-full md:w-[84px]  '>
                  <button onClick={()=> handleSearchButton() } className='h-full md:h-full w-full md:w-[84px] bg-buttomColor flex flex-row m-0 md:mr-0 rounded-lg md:rounded-lg justify-center hover:bg-buttomFocus' >
                        <img className='md:flex hidden' src={searchIcon} alt="searchIcon" /> 
                        <div className='flex md:hidden p-5 '>
                          <p>
                            Procurar
                          </p>
                        </div>         
                  </button>
            </div>
        </div>
       
      </div>
     
    </div>
  )
}

export default Searcher