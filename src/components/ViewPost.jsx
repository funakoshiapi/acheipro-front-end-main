
import { useState, useEffect } from 'react';
import { POSTS_SLUG_API_URL, MEDIA_API_URL } from '../lib/constant';
import { useParams } from 'react-router-dom';
import parse from 'html-react-parser';
import axios from 'axios';
import { Navbar } from '.';
import "@wordpress/block-library/build-style/common.css";
import "@wordpress/block-library/build-style/style.css";
import "@wordpress/block-library/build-style/theme.css";
import Subscribe from './Subscribe';










export default function ViewPost() {
    const [post, setPost] = useState();
    const [imageLink, setImageLink] = useState();

    const { text } = useParams();

    useEffect(() => {
        async function getPost() {

            window.scrollTo(0, 0);
            try {
                await axios.get(`${POSTS_SLUG_API_URL}=${text}`)
                    .then(function (response) {
                        setPost(response.data[0]);

                    })
            } catch (error) {
                console.error(error);
            }
        };

        getPost();
       
    }, []);


    async function getFeaturedMdeia() {
        try {
            await axios.get(`${MEDIA_API_URL}/${post.featured_media}`)
                .then(function (response) {
                    setImageLink(response.data.link)
                })
        } catch (error) {
            console.error(error);
        }
    };
    getFeaturedMdeia();

    return (
        <>
            <Navbar />

            <div className="  bg-white  sm:py-32">
                {
                    post != null ?


                        <div className=" w-full mx-auto px-6 lg:px-8 justify-center  items-center">
                            <div className='flex mb-12 justify-center items-center'>
                                <img className=" shadow-xl w-[50rem] h-[20rem] md:w-[80rem] md:h-[40rem]  object-cover  rounded" src={imageLink} />
                            </div>
                           
                                
                                    <div className=" justify-center mx-auto lg:w-[70%]  items-center text-base leading-7 text-gray-700 ">
                                        <div className=" px-5 w-full flex flex-row-reverse justify-center  items-center  mt-2 text-3xl font-bold">
                                        
                                            {post.title.rendered}
                                        
                                        </div>
      
                                        <div className=" flex flex-col  text-lg mt-[2rem] space-y-6 justify-center items-center">
                                            {parse(post.content.rendered)}
                                        </div>
                                    </div>
                                
                         
                        </div>

                        :

                        null
                }
                <div className='mt-[5%]'>
                    <Subscribe/>
                </div>
               
            </div>
        </>

    )
}
