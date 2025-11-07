
import Post from './Post';
import { Navbar } from '.';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { POSTS_API_URL} from '../lib/constant';
import Subscribe from './Subscribe';


export default function Blog() {
  const [posts, setPosts] = useState([]);


  useEffect(() => {

    window.scrollTo(0, 0);
    
    async function getAllPostsFromServer(){
        try {
            await axios.get(POSTS_API_URL)
            .then(function (response){
                setPosts(response.data);
            })
            
          } catch (error) {
            console.error(error);
          }
        };

        getAllPostsFromServer();
  }, []);
    
  function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
  }
    
  return (
    <>
         <div className={`w-full bg-headerColor`}>
            <Navbar />
          </div>
        <div className=" bg- bg-white flex flex-col items-center justify-center min-h-screen">
      
      <title>AcheiPro Blog</title>
    
    <main className="mt-20 flex flex-col items-center flex-1 px-20 py-10">
      {posts && (
        <div className=" flex flex-col md:flex-col lg:grid lg:grid-cols-2 gap-5">
          {posts.map((post, id) => {
            return (
              <div key={id}>
                <Post post={post}/>
              </div>
            );
          })}
        </div>
      )}
      
    </main>

    <div className='mb-4'>
                    <Subscribe/>
                </div>

  </div>




    </>

  );
}