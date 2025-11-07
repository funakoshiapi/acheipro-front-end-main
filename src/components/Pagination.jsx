
import React, { useContext, useState } from 'react'
import { ArrowLongLeftIcon, ArrowLongRightIcon } from '@heroicons/react/20/solid';
import axios from 'axios';
import {useSearchParams } from 'react-router-dom'
import {CompaniesContext} from '../context/appContext';


export default function Pagination({pagination}) {

    const _companiesContext = useContext(CompaniesContext);
    const [searchParams] = useSearchParams();
    //const [currentPage, setCurrentPage] = useState(pagination.CurrentPage);

    function getPage(pagenumber)
    {
        axios.get(`${import.meta.env.VITE_APP_API_URL}/api/companies?Industry=${searchParams.get('servico')}&Province=${searchParams.get('provincia')}&PageNumber=${pagenumber}`, 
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

        window.scrollTo(0, 0);
    }

    function pages(totalPages){

        let content = [];
        
        for(let page = 1; page <= totalPages; page++){
            
            content.push(        
             <button
                key={page}
                className={`inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium  ${pagination.CurrentPage === page ? "text-blue-700 border-blue-700": "text-gray-500 " } hover:border-gray-300 hover:text-gray-700`}
                onClick={() => getPage(page)}
              >
                {page}
              </button>
              
              )
        }
        return content;
    }

    function nextPage(){
        if(pagination.HasNext)
        {
            const nextPage = pagination.CurrentPage + 1;
            getPage(nextPage);
        }
    }

    function previousPage(){
        if(pagination.HasPrevious)
        {
            const nextPage = pagination.CurrentPage  - 1;
            getPage(nextPage);
        }
    }

  return (
    <nav className="justify-center w-full flex items-center border-t border-gray-200 px-4 sm:px-0 ">

      <div className="flex  md:-mt-px md:flex m-3">
        {pages(pagination.TotalPages)}
        {/* Current: "border-indigo-500 text-indigo-600", Default: "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300" */}
      </div>  
    </nav>
  )
}

