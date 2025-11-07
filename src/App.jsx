
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Buttom, FinderTable, Footer, Guide, Navbar, Hero, SearchResult, ServiceProviderProfile, Login } from '@src/components';
import { CompaniesContext } from './context/appContext';
import React, { useState } from 'react';
import { Registration } from './components/Registration';
import Dashboard from './components/Dashboard';
import NotFound from './components/NotFound';
import axios from 'axios';
import PasswordRecoveryRequest from './components/PasswordRecoveryRequest';
import UpdatePassword from './components/UpdatePassword';
import Blog from './components/Blog';
import ViewPost from './components/ViewPost';


function App() {
  
  const [companies, setCompanies] = useState([]);
  async function refreshToken()
  {
      return await axios.post(`${import.meta.env.VITE_APP_API_URL}/api/token/refresh`,
      {
          accessToken : localStorage.getItem("access"),
          refreshToken: localStorage.getItem("refresh")
      },
      {headers: {
                  
          "Content-Type": "application/json",
      }})
      .then(async function(response) {
          localStorage.setItem('access', response.data.accessToken);
          localStorage.setItem('refresh', response.data.refreshToken);
          return response;
      })
      .catch(function (error) {
          if (error.response) {
              console.error(error.response.status);
              navigate('/login');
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
      ;
  }

  axios.interceptors.response.use(
      response => {
        return response;
      },
      async error => {

        if(error.request && error.request.status === 401  ) {

          // Set Failed Request
          let failedRequest = error.config;

          //Method to get new token
          response = await refreshToken()

          // Set axios instance header
          axios.defaults.headers['Authorization'] = 'Bearer ' + localStorage.getItem('access');
          
          // Set failed request header
          failedRequest.headers['Authorization'] = 'Bearer ' + localStorage.getItem('access');

          // Retry failed request
          console.error(failedRequest);

          return axios(failedRequest);
        }
        return Promise.reject(error)
        //throw error;
      },
    );

  return (
    <CompaniesContext.Provider value={{ companies, setCompanies }}>
        <Router>
          <div className="bg-headerColor w-full overflow-hidden">
            <Routes>

              <Route exact path='/' element={<Hero />} />
              <Route exact path='/busca' element={<SearchResult />} />
              <Route exact path='/perfil/:id' element={<ServiceProviderProfile />} />
              <Route exact path='/login' element={<Login />} />
              <Route exact path='/registrar' element={<Registration />} />
              <Route exact path='/dashboard' element={<Dashboard />} />
              <Route exact path='/recuperar-chave' element={<PasswordRecoveryRequest />} />
              <Route exact path='/recuperar-chave/:id/:text' element={<UpdatePassword />} />
              <Route exact path='/blog' element={<Blog/>} />
              <Route exact path='/blog/post/:text' element={<ViewPost/>} />
              <Route exact path='*' element={<NotFound/>} />

            </Routes>

            {/* this portion will be the maketting section of the app 
        <div className={`bg-focusColor ${styles.paddingX} ${styles.flexStart}`}>
          <div className={`${styles.boxWidth}`}>
            Directions
            Selling Point
            Fider Table By Province
            Footer
          </div>
        
        </div>
        */}
          </div>
        </Router>
        <Footer/>
     
      </CompaniesContext.Provider>
  )
}

export default App












