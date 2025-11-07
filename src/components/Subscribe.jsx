/*
  This example requires some changes to your config:
  
  ```
  // tailwind.config.js
  module.exports = {
    // ...
    plugins: [
      // ...
      require('@tailwindcss/forms'),
    ],
  }
  ```
*/
import { useNavigate} from "react-router-dom";

export default function Subscribe() {

  const navigate = useNavigate();

    return (
      <div className=" bg-white">
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="justify-center items-center relative isolate overflow-hidden bg-[#fafc86] px-6 py-16  sm:rounded-3xl sm:px-24 xl:py-32">
            <h2 className="mx-auto max-w-2xl text-center text-3xl font-bold tracking-tight text-blue-800 sm:text-4xl">
              Ganhe Visibilidade Digital.
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-center text-lg leading-8 text-blue-800">
              Promova a sua empresa gratuitamente na Acheipro, a plataforma que te garante visibilidade na digital
            </p>
              <div className=" flex justify-center items-center mt-8">
              <button
                  onClick={()=> navigate('/registrar')}
                  type="submit"
                  className=" w-[15rem] h-[4rem] flex-none rounded-md bg-white px-3.5 py-2.5 text-lg  font-bold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Começar
                </button>
              </div>

           
            <svg
              viewBox="0 0 1024 1024"
              className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2"
              aria-hidden="true"
            >
            </svg>
          </div>
        </div>
      </div>
    )
  }
  