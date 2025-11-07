import React from 'react'
import { locationIcon } from '@src/assets';
import { phone } from '@src/assets';
import { industry } from '@src/assets';
import { useNavigate} from 'react-router-dom'
import { UserCircleIcon } from '@heroicons/react/24/outline';


function ServiceProviderPicture({data}) {
    
    const navigate = useNavigate();
  return (
    <div className=" flex flex-row max-w-[500px] px-4" onClick={()=> navigate(`/perfil/${data.id}`)}>
        <div className="my-4  h-20 w-20 md:h-32 md:w-32 overflow-hidden  border-none">
            {
                data.imageName === "" || data.imageName === null  || data.imageName === undefined ?

                <UserCircleIcon  className="h-20 w-20 text-gray-400 cursor-pointer" aria-hidden="true" />
                :
                <img src={`${import.meta.env.VITE_APP_API_URL}/resources/` + data.imageName} alt='profilePhoto' className="shadow-md rounded-full object-fit  w-full h-full cursor-pointer"  />
            }

        </div>
    <div className='flex flex-col w-[170px] mx-7 my-7 cursor-pointer' >
            <div className=' text-sm md:text-lg font-semibold mb-2'>
                {data.name.toUpperCase()}
            </div>
        <div className=' -ml-2 flex flex-row text-sm md:text-base font-light text-gray-500'>
            <img src={industry} alt='profilePhoto ' className='  w-[23px] mr-3' />
            {data.industry}
        </div>
        
        <div className=' -ml-4 flex flex-row text-sm md:text-base font-light text-gray-500'>
            <img src={locationIcon} alt='profilePhoto ' className='  w-[46px]' />
                {data.fullAddress.toUpperCase()}
        </div>
        
        <div className='-ml-2 flex flex-row  text-sm md:text-base w-full font-light text-gray-500'>
            <img src={phone} alt='profilePhoto ' className='  w-[20px] mr-4' />
                {data.telephone}
        </div>
    </div>
</div>
  )
}

export default ServiceProviderPicture