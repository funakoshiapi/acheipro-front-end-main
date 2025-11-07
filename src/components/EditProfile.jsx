import React, { useState, Fragment, useEffect } from 'react';
import styles from '@src/style';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { Dialog, Transition, Listbox } from '@headlessui/react';
import { CheckIcon, XMarkIcon  } from '@heroicons/react/24/outline';
import { UserCircleIcon } from '@heroicons/react/24/outline';
import { ChevronUpDownIcon } from '@heroicons/react/20/solid';
import { Picker } from './Picker';
import Resizer from "react-image-file-resizer";




export function EditProfile() {

    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [saved, setSaved] = useState(false);

    const industryType = [
        { id: 1, name: 'Arquitetura' },
        { id: 2, name: 'Juridicos' },
        { id: 3, name: 'Contabilidade' },
        { id: 4, name: 'Construção' },
        { id: 5, name: 'Consultoria' },
        { id: 6, name: 'Informática' },
        { id: 7, name: 'Mecanica' },
        { id: 8, name: 'Marketing' },
        { id: 9, name: 'Energia' },
        { id: 10, name: 'Outros' },
        { id: 11, name: 'Seguros' },
        { id: 12, name: 'Eventos' },
        { id: 13, name: 'Entretenimento' },
        { id: 14, name: 'Educação' }
    ]

    const countries = [
        { id: 1, name: 'Angola' },
    ]

    const provinces = [
        { id: 1, name: 'Bengo' },
        { id: 2, name: 'Benguela' },
        { id: 3, name: 'Bié' },
        { id: 4, name: 'Cabinda' },
        { id: 5, name: 'Cuando Cubango' },
        { id: 6, name: 'Cuanza Norte' },
        { id: 7, name: 'Cuanza Sul' },
        { id: 8, name: 'Cunene' },
        { id: 9, name: 'Huambo' },
        { id: 10, name: 'Huila' },
        { id: 11, name: 'Luanda' },
        { id: 12, name: 'Lunda Norte' },
        { id: 13, name: 'Lunda Sul' },
        { id: 14, name: 'Malanje' },
        { id: 15, name: 'Moxico' },
        { id: 16, name: 'Namibe' },
        { id: 17, name: 'Uíge' },
        { id: 18, name: 'Zaire' },
    ]


    const [selectedCountries, setSelectedCountries] = useState(countries[0]);
    const [selectedProvinces, setSelectedProvinces] = useState(provinces[0]);

    const [selected, setSelected] = useState(industryType[3])
    const [companyName, setCompanyName] = useState('');
    const [address, setAddress] = useState('');
    const [industry, setIndustry] = useState(selected.name);
    const [country, setCountry] = useState(selectedCountries.name);
    const [province, setProvince] = useState(selectedProvinces.name);
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [website, setWebsite] = useState('');
    const [descriptionCompany, setDescriptionCompany] = useState('');
    const [descriptionMission, setDescriptionMission] = useState('');
    const [emptyField, setEmptyField] = useState(false);
    const[companyId, setCompanyId]= useState(localStorage.getItem('companyId'));
    const [file, setFile] = useState(null);
    const [companyImageName, setCompanyImageName] = useState('');
    const [warning, setWarning] = useState(false);
    

      const resizeFile = (file) =>
  new Promise((resolve) => {
    Resizer.imageFileResizer(
      file,
      150,
      150,
      "JPEG",
      100,
      0,
      (uri) => {
        resolve(uri);
      },
      "file"
    );
  });

    useEffect(() => {

        const accessToken = localStorage.getItem('access');

        if (accessToken === "" || accessToken === null) {
            navigate("/login");
        }

        if (localStorage.getItem("username") == null || localStorage.getItem("username") == "") {
            navigate("/login");
        }

        getCompanyId(localStorage.getItem('username'))

        // if no company Id stop here. Company will need to be created.  
        if (companyId !== null) {
            axios.get(`${import.meta.env.VITE_APP_API_URL}/api/companies/${localStorage.getItem('companyId')}`,
            ).then(async function (response) {

                setCompanyName(response.data.name);
                setAddress(response.data.address);
                setIndustry(response.data.industry);
                setSelected({id:"", name: response.data.industry});
                setCountry(response.data.country);
                setSelectedCountries({id:"", name: response.data.country});
                setProvince(response.data.province);
                setSelectedProvinces({id:"", name: response.data.province})
                setPhone(response.data.telephone);
                setEmail(response.data.email);
                setWebsite(response.data.website);
                setCompanyImageName(response.data.imageName);

            })
                .catch(function (error) {
                    if (error.response) {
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

                axios.get(`${import.meta.env.VITE_APP_API_URL}/api/companies/data/${localStorage.getItem('companyId')}`,

                ).then(async function (response) {
                setDescriptionCompany(response.data.companyDescription);
                setDescriptionMission(response.data.companyMission);

            })
                .catch(function (error) {
                    if (error.response) {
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
        }
    }, [companyId])

    async function updateUserCompanyId(){
        await axios.put(`${import.meta.env.VITE_APP_API_URL}/api/companies/updateUserCompanyId`, 
        {
           userName :  localStorage.getItem('username'),
           companyId : localStorage.getItem('companyId'),
        },
        {
            headers:{
                "Authorization": `Bearer ${localStorage.getItem('access')}`
            }
        }
        ).then(function(response){
            //navigate(`//localhost:5173/perfil/${localStorage.getItem('companyId')}`)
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
    }

    async function getCompanyId(userName) {
        await axios.get(`${import.meta.env.VITE_APP_API_URL}/api/companies/user?userName=${userName}`,
            {
                headers: {
                    
                    "Content-Type": "application/json",
                    Authorization : `Bearer ${localStorage.getItem("access")}`
                }
            }
        ).then(async function(response) {

            if(response.data.companyId !== null)
            {
                localStorage.setItem('companyId', response.data.companyId);
                setCompanyId(localStorage.getItem('companyId')); 
            }
        })
            .catch(function (error) {
                if (error.response) {
                    if (error.response.status === 401) {
                        localStorage.clear();
                        navigate("/");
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
    }

    function classNames(...classes) {
        return classes.filter(Boolean).join(' ')
    }

    async function Save() {

        const fildEmpty = EmptyFields();

        setEmptyField(fildEmpty);

        if (!fildEmpty) {

            //CREATE COMPANY
            if (localStorage.getItem('companyId') === null) {
                await axios.post(`${import.meta.env.VITE_APP_API_URL}/api/companies`,
                    {
                        name: companyName,
                        address: address,
                        industry: selected.name,
                        country: selectedCountries.name,
                        province: selectedProvinces.name,
                        telephone: phone,
                        email: email,
                        website: website,
                        imageName : companyImageName
                    },
                    { 
                        headers:{
                        "Content-Type" : "application/json",
                        'Authorization': `Bearer ${localStorage.getItem("access")}`
                      }
                    }
                )
                    .then(function (response) {
                        localStorage.setItem('companyId', response.data.id)
                        console.error(response.status);
                    })
                    .catch(function (error) {
                        if (error.response) {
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

                    updateUserCompanyId();

                    
                    await axios.post(`${import.meta.env.VITE_APP_API_URL}/api/companies/data?companyId=${localStorage.getItem("companyId")}`,
                    {
                        companyDescription : descriptionCompany,
                        companyMission : descriptionMission,
                    },
                    {
                        headers:{
                            "Content-Type" : "application/json",
                            'Authorization': `Bearer ${localStorage.getItem("access")}`
                          }
                    }
                )
                    .then(function (response) {
                        console.error(response.status);
                        setSaved(true)
                    })

                    .catch(function (error) {
                        if (error.response) {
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
            else {
                // EDIT COMAPNY
                console.error(companyImageName)

                await axios.put(`${import.meta.env.VITE_APP_API_URL}/api/companies/${localStorage.getItem("companyId")}`,
                    {
                        name: companyName,
                        address: address,
                        industry: selected.name,
                        country: selectedCountries.name,
                        province: selectedProvinces.name,
                        telephone: phone,
                        email: email,
                        website: website,
                        imageName : companyImageName
                    },
                    {
                        headers:{
                            "Content-Type" : "application/json",
                            'Authorization': `Bearer ${localStorage.getItem("access")}`
                          }
                    }
                )
                    .then(function (response) {
                        console.error(response.status);
                    })

                    .catch(function (error) {
                        if (error.response) {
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

                    await axios.put(`${import.meta.env.VITE_APP_API_URL}/api/companies/data/${localStorage.getItem('companyId')}`,
                    {
                        companyDescription : descriptionCompany,
                        companyMission : descriptionMission,
                    },
                    {
                        headers:{
                            "Content-Type" : "application/json",
                            'Authorization': `Bearer ${localStorage.getItem("access")}`
                          }
                    }
                )
                    .then(function (response) {
                        console.error(response.status);
                        setSaved(true)
                    })

                    .catch(function (error) {
                        if (error.response) {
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

    function EmptyFields() {

        if (companyName === '' || address === '' || industry === '' || country === '' || province === '' || phone === '' || email === '' || descriptionCompany === '' || descriptionMission === '') {
            return true;
        }
        else {
            return false;
        }
    }

    function CharCount(value){
        var count = 0;

        for(var i =0; i < value.length; i++){
            count++ ;
        }

        return(
            <div className=' flex justify-end p-3 w-full items-end'>
                {`${count}/1000`}
            </div>
        );
    }


    async function handleImageChange(e){
        
        const image = await resizeFile(e.target.files[0]);
        setFile(image);
        console.error(image);
    }

    async function handleImageSave()
    {
        setWarning(false);

        const form = new FormData();

        const headers = { 
            'Authorization': `Bearer ${localStorage.getItem('access')}`,
        };
        
        if( companyImageName === "" || companyImageName === null || companyImageName === undefined)
        {
            form.append('CompanyId', localStorage.getItem('companyId') );
            form.append('ImageFile', file);

             const imageName =  await axios.post(`${import.meta.env.VITE_APP_API_URL}/api/companies/image`, form, {headers})
            .then(function (response){
                setCompanyImageName(response.data.imageName)
                return response.data.imageName
             })
             .catch(function (error) {
                if (error.response.status === 400) {
                    setWarning(true);  
                }

                if (error.response.status === 401) {
                    
                    localStorage.clear();
                    navigate("/login")
                    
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

            axios.put(`${import.meta.env.VITE_APP_API_URL}/api/companies/${localStorage.getItem("companyId")}`,
            {
                name: companyName,
                address: address,
                industry: selected.name,
                country: selectedCountries.name,
                province: selectedProvinces.name,
                telephone: phone,
                email: email,
                website: website,
                imageName : imageName === undefined ? companyImageName : imageName
            },
            {
                headers:{
                     "Authorization" : `Bearer ${localStorage.getItem("access")}`
                }
            }
        )
            .then(function (response) {
                console.error(response.status);
            })
    
            .catch(function (error) {
                if (error.response) {
                    console.error(error);

                if (error.response.status === 401) {
                    
                    localStorage.clear();
                    navigate("/login")
                    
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
        }
        
    else {
            
            form.append('CompanyId', localStorage.getItem('companyId') );
            form.append('ImageFile', file);

           const imageName =  await axios.put(`${import.meta.env.VITE_APP_API_URL}/api/companies/image`, form, {headers})
            .then(function(response){
                setCompanyImageName(response.data.imageName)
                return response.data.imageName
            })
            .catch(function (error) {
                if (error.response) {
                    if(error.response.status === 400)
                    {
                        setWarning(true);
                    }

                if (error.response.status === 401) {
                    
                    localStorage.clear();
                    navigate("/login")
                    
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

            axios.put(`${import.meta.env.VITE_APP_API_URL}/api/companies/${localStorage.getItem("companyId")}`,
        {
            name: companyName,
            address: address,
            industry: selected.name,
            country: selectedCountries.name,
            province: selectedProvinces.name,
            telephone: phone,
            email: email,
            website: website,
            imageName : imageName === undefined ? companyImageName : imageName
        }
        ,{
            headers:{
                 "Authorization" : `Bearer ${localStorage.getItem("access")}`
            }
        }
    )
        .then(function (response) {
            console.error(response.status);
        })

        .catch(function (error) {
            if (error.response) {
                console.error(error);

                if (error.response.status === 401) {
                    
                    localStorage.clear();
                    navigate("/login")
                    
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
        
        }     
    }


    async function DeleteProfile()
    {
        axios.delete(`${import.meta.env.VITE_APP_API_URL}/api/companies/${localStorage.getItem('companyId')}`,
        {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('access')}`,
            }
        })
        .then(response => {
            
            console.error(`Deleted post with ID ${postIdToDelete}`);
        })
        .catch(error => {
        console.error(error);
        });

        localStorage.removeItem("companyId");
        await updateUserCompanyId();
        setOpen(false);
        navigate('/');
        window.location.reload();
    }

    function closeModal()
    {
        setSaved(false);
        navigate(`/perfil/${localStorage.getItem('companyId')}`)
    }

    return (

        <div className="flex flex-col">
            <div className="border-b border-gray-200 pb-5">
                <h3 className="text-base font-semibold leading-6 text-gray-900">Editar Perfil</h3>
            </div>

            <div  className="grid grid-cols-1 gap-x-6 gap-y-8 sm:max-w-xl sm:grid-cols-6">
                    <div  className="col-span-full flex items-center gap-x-8">
                    
                    

                      {companyImageName === "" || companyImageName === null || companyImageName === undefined  ?
                      
                      <UserCircleIcon hidden={companyId === null} className="h-20 w-20 text-gray-400" aria-hidden="true" />
                      
                      :
                      <div className="my-4  h-20 w-20 md:h-32 md:w-32 overflow-hidden  border-none">
                        <img
                            src={ companyImageName !== "" ? `${import.meta.env.VITE_APP_API_URL}/resources/${companyImageName}`: URL.createObjectURL(file)}
                            alt="companyPicture"
                            className="shadow-md rounded-full object-fit  md:w-full md:h-full"
                      />  
                      </div>

                      
                    }
            
                      <div hidden={companyId === null}>
                        <input
                        
                            type='file'
                            name="myImage"
                            className="w-1/2 rounded-md  px-3 py-2 text-sm font-semibold bg-buttomColor hover:bg-yellow-100 text-black"
                            onChange={ async (e) =>  await handleImageChange(e)}
                        />
                        <p className="mt-2 text-xs leading-5 text-gray-700">JPG, GIF or PNG. 1MB max.</p>
                            {warning ?
                                    <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-m font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                                    Por favor use imagem com o formato .JPG, .PNG our JPEG
                               </span>
                               :
                               null
                        }
                
                      </div>
                    </div>
                    <button hidden={companyId === null} onClick={() =>handleImageSave()} className="rounded-md  px-3 py-2 text-sm font-semibold bg-buttomColor hover:bg-yellow-100 text-black">
                        Gravar Imagem
                    </button>
            </div>

            <div className={`bg-headerColor ${styles.flexStart}`} >
                <div className={`${styles.boxWidth}`}>
                    <section id="editProfile" className={`flex  flex-col ${styles.paddingY}`}>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                                Nome da Empresa
                            </label>
                            <div className="mt-2 mb-8">
                                <input
                                    type="name"
                                    name="empresa"
                                    id="empresa"
                                    className="p-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    placeholder="empresa"
                                    onChange={(e) => setCompanyName(e.target.value)}
                                    defaultValue={companyName}
                                />
                            </div>
                        </div>

                       <Picker selected={selected} setSelected ={setSelected} list={industryType} label={"Industria"}/> 

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                                Localização
                            </label>
                            <div className="mt-2 mb-8">
                                <input
                                    type="name"
                                    name="localização"
                                    id="localização"
                                    className="p-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    placeholder="localização"
                                    onChange={(e) => setAddress(e.target.value)}
                                    defaultValue={address}
                                />
                            </div>
                        </div>

                
                            <Picker selected={selectedCountries} setSelected ={setSelectedCountries} list={countries} label={"País"}/>                          


                        <Picker onClick={()=> setProvince(selectedProvinces.name)} selected={selectedProvinces} setSelected ={setSelectedProvinces} list={provinces} label={"Provincia"}/> 

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                                Telefone
                            </label>
                            <div className="mt-2 mb-8">
                                <input
                                    type="phone"
                                    name="phone"
                                    id="phone"
                                    className="p-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    placeholder="telefone"
                                    onChange={(e) => setPhone(e.target.value)}
                                    defaultValue={phone}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                                Email
                            </label>
                            <div className="mt-2 mb-8">
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    className="p-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    placeholder="email"
                                    onChange={(e) => setEmail(e.target.value)}
                                    defaultValue={email}
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="website" className="block text-sm font-medium leading-6 text-gray-900">
                                Website
                            </label>
                            <div className="mt-2 mb-8">
                                <input
                                    type="website"
                                    name="website"
                                    id="website"
                                    className="p-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    placeholder="https://www.acheipro.com"
                                    onChange={(e) => setWebsite(e.target.value)}
                                    defaultValue={website}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="comment" className="block text-sm font-medium leading-6 text-gray-900">
                                Descrição da Empresa
                            </label>
                            <div className="mt-2">
                                <textarea
                                    rows={6}
                                    name="comment"
                                    id="comment"
                                    className="p-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    defaultValue={descriptionCompany}
                                    placeholder="Descrição da empresa ..."
                                    onChange={(e) => setDescriptionCompany(e.target.value)}
                                    maxLength="1000"
                                />
                                {<div className=' flex justify-end p-3 w-full items-end'>
                                    {CharCount(descriptionCompany)}
                                </div>}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="comment" className="block text-sm font-medium leading-6 text-gray-900">
                                Os Nossos Serviços
                            </label>
                            <div className="mt-2">
                                <textarea
                                    rows={6}
                                    name="comment"
                                    id="comment"
                                    className="p-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    defaultValue={descriptionMission}
                                    placeholder="Os nossos serviços ..."
                                    onChange={(e) => setDescriptionMission(e.target.value)}
                                    maxLength="1000"
                                />
                                {<div className=' flex justify-end p-3 w-full items-end'>
                                    {CharCount(descriptionMission)}
                                </div>}
                            </div>
          
                        </div>
                        {
                            emptyField ?
                                <div className='mt-6 flex items-center justify-center'>
                                    <span className="inline-flex items-center rounded-full bg-red-50 px-9 py-1 text-m font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                                        Por favor complete o formulario antes de gravar
                                    </span>
                                </div>
                                :
                                null
                        }

                        <div className='flex flex-row md:flex-col gap-4 w-full justify-center items-center'>
                            <button
                                onClick={() => Save()}
                                className="w-1/2 mt-7 lg:w-1/4 bg-buttomColor hover:bg-yellow-100 text-black font-bold py-3 px-4 rounded-full border-">
                                {localStorage.getItem('companyId') == null ?
                                    <span> Criar Empresa</span>
                                    :
                                    <span>Gravar</span>
                                }
                            </button>
                        </div>

                        <div className='flex flex-row md:flex-col gap-4 w-full justify-center items-center'>
                            
                        {
                            localStorage.getItem('companyId') !== null ?
                            <button
                            onClick={()=> setOpen(true)}
                            className="w-1/2 mt-7 lg:w-1/4 bg-red-500 hover:bg-red-400 text-black font-bold py-3 px-4 rounded-full border-">
                                <span> Eliminar Perfil</span>
                            </button>
                            :
                            null
                        }

                        </div>

                    </section>
                </div>
            </div>

            <Transition.Root show={open} as={Fragment}>
                  <Dialog as="div" className="relative z-10" onClose={setOpen}>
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
                                  Esta prestes a eliminar o seu perfil
                                </Dialog.Title>
                                <div className="mt-2">
                                  <p className="text-sm text-gray-500">
                                    O seu perfil será eliminado desta conta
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
                            </div>
                          </Dialog.Panel>
                        </Transition.Child>
                      </div>
                    </div>
                  </Dialog>
                </Transition.Root>

                <Transition.Root show={saved} as={Fragment}>
                  <Dialog as="div" className="relative z-10" onClose={setOpen}>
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
                              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                                <CheckIcon className="h-6 w-6 text-green-600" aria-hidden="true" />
                              </div>
                              <div className="mt-3 text-center sm:mt-5">
                                <Dialog.Title as="h3" className="text-base font-semibold leading-6 text-gray-900">
                                  Perfil Gravado
                                </Dialog.Title>
                                <div className="mt-2">
                                  <p className="text-sm text-gray-500">
                                    O seu perfil foi gravado com sucesso
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="mt-5 sm:mt-6">
                              <button
                                type="button"
                                className="inline-flex w-full justify-center rounded-md bg-blue-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                onClick={() => closeModal()}
                              >
                                Continuar
                              </button>
                            </div>
                          </Dialog.Panel>
                        </Transition.Child>
                      </div>
                    </div>
                  </Dialog>
                </Transition.Root>
        </div>
    )



}