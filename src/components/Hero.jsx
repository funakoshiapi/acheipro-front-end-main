import React, {useEffect} from 'react'
import styles from '@src/style'
import { Searcher, Services, Navbar} from '.'
import { services } from '@src/constants'





const Hero = () => (

  <>

                <div className={`${styles.paddingX} ${styles.flexCenter}`}>
          <div className={`${styles.boxWidth} bg-headerColor`}>
            <Navbar />
          </div>
        </div>
  
 
  <div className={`bg-headerColor ${styles.flexStart}`}>

    <div className={`${styles.boxWidth}`}>
      <section id="home" className={`flex  flex-col ${styles.paddingY}`}>
        <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}>
          <div className=' flex flex-row justify-between items-center w-full mb-12'>
            <h1 className='text-[18px] text-neutral-900 flex-1 font-poppins font-bold text-xl md:text-4xl ss:leading-[26px]'>
              Encontre os melhores prestadores de serviço
            </h1>
          </div>
          <div className='flex flex-col justify-between items-center w-full'>
            <Searcher />
          </div>
        </div>
        <div className={`mt-12 w-fullflex-col xl:px-0 sm:px-16 `}>
          <div className=" justify-start font-extralight text-xl md:text-3xl mt-12 px-16 md:px-0 ">
            Serviços mais procurados
          </div>
          <div className='px-12 md:px-0 mb-12 w-full flex flex-col md:flex-row md:space-x-[17px] space-y-[17px] md:space-y-[0px] mt-10 justify-center items-center'>
            {services.map((s, index) => (
              <Services key={index} data={s} />

            ))}
          </div>
        </div>
        <div className={`mt-12 w-fullflex-col xl:px-0 sm:px-16 `}>
          <div className='px-12 mb-12 w-full flex flex-col md:flex-row md:space-x-[17px] space-y-[17px] md:space-y-[0px] mt-10 justify-center items-center'>

          </div>
        </div>

      </section>
    </div>

  </div>
  </>
)

export default Hero