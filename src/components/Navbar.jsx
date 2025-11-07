import React, {useState, useEffect} from 'react'
import { useNavigate} from "react-router-dom";
import { navLinks } from '@src/constants'
import logoUrl from '@src/assets/logo6.svg?url'
import close from '@src/assets/close.svg?url'
import menu from '@src/assets/menu.svg?url'

const Navbar = () => {

  const navigate = useNavigate();
  const [toggle, setToggle] = useState(false);
  const [logged, setLogged] =useState(false)

  function UserLogged(){
     
    const accessKey = localStorage.getItem('access');
    const userName = localStorage.getItem ('username');

    if(userName !== null && accessKey !== null)
    {
       setLogged(true);
    }
    else{
      setLogged(false);
    }

    
  }

  useEffect(()=>{

    UserLogged();

  },[logged])

  function Logout()
  {
    localStorage.removeItem('access');
    localStorage.removeItem('username');
    localStorage.removeItem('refresh');
    localStorage.removeItem('companyId');
    navigate('/');
    window.location.reload();
    
  }



  return (
    <nav className='bg-headerColor w-full  flex py-1 justify-between items-center navbar cursor-pointer'>
        <div className='justify-between items-end'>
          <img src={logoUrl} 
               alt="AcheiPro" 
               className=' w-[166px] ml-3 md:ml-0 md:w-[224px] h-[72px]'
               onClick={()=> navigate('/')}
               
          />
        </div>
       
    
      <ul className='mr-8 list-none sm:flex hidden justify-end items-center flex-1'>
          
          {
            logged === false ?

            <li 
            className={`font-poppins
                        font-normal
                        cursor-pointer
                        text-[16px]
                        mr-6 `}
          >
              <button  onClick={()=>navigate('/registrar')} className='font-semibold text-[#245078] underline decoration-1 h-full md:h-full w-full p-2 bg-buttomColor flex flex-row m-0 md:mr-0 rounded-lg md:rounded-lg justify-center hover:bg-buttomFocus'>
                Registrar o seu Serviço
              </button>
          </li>
          :
          null


          }


            <li 
              className={`font-poppins
                          font-normal
                          cursor-pointer
                          text-[16px]
                          mr-6 `}
            >
                <a onClick={()=>navigate('/dashboard')}>
                  Dashboard
                </a>
            </li>

         { /*  <li 
              className={`font-poppins
                          font-normal
                          cursor-pointer
                          text-[16px]
                          mr-6 `}
            >
                <a onClick={()=>navigate('/blog')}>
                  Blog
                </a>
            </li> */}
 
            <li 
              className={`font-poppins
                          font-normal
                          cursor-pointer
                          text-[16px]
                          mr-6 `}
            >
                {
                  logged === false ?

                  <a onClick={()=>navigate('/login')}>
                  Login
                  </a>
                  :
                  <a onClick={()=>Logout()}>
                  Logout
                  </a>
                
                }
            </li>
          
      </ul>
      
      <div className='md:hidden flex flex-1 justify-end items-center mr-8'>
            <img className='w-[28px] h-[28px] object-contain' src={toggle ? close : menu} alt="menuIcon" onClick={() => setToggle((prev) =>(!prev)) }/>
      </div>
      <div
        className={`${toggle ? 'flex' : 'hidden'}  border-b-2 rounded-3xl md:hidden mt-4 w-full h-[70%] p-6 bg-headerColor absolute top-20 right-0 mx-0 my-2 min-w-[140px] sidebar`}>
        <ul className='list-none justify-center items-center flex flex-col w-full rounded-full'>
        {
            logged === false ?

            <li 
            className={`font-poppins
                        font-normal
                        cursor-pointer
                        text-[16px]
                        mr-6 `}
          >
              <a onClick={()=>navigate('/registrar')}>
                Registrar o seu Serviço
              </a>
          </li>
          :
          null


          }


            <li 
              className={`font-poppins
                          font-normal
                          cursor-pointer
                          text-[16px]
                          mr-6 `}
            >
                <a onClick={()=>navigate('/dashboard')}>
                  Dashboard
                </a>
            </li>

          {/*  <li 
              className={`font-poppins
                          font-normal
                          cursor-pointer
                          text-[16px]
                          mr-6 `}
            >
                <a onClick={()=>navigate('/blog')}>
                  Blog
                </a>
            </li> */}
 
            <li 
              className={`font-poppins
                          font-normal
                          cursor-pointer
                          text-[16px]
                          mr-6 `}
            >
                {
                  logged === false ?

                  <a onClick={()=>navigate('/login')}>
                  Login
                  </a>
                  :
                  <a onClick={()=>Logout()}>
                  Logout
                  </a>
                
                }
            </li>
          
        </ul>

      </div>
    </nav>
  )
}

export default Navbar