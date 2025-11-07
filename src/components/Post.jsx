import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { MEDIA_API_URL } from '../lib/constant';
import { useNavigate} from "react-router-dom";



export default function Post({ post }) {

    const [postImg, setPostImg] = useState('');



    const navigate = useNavigate();
    
    useEffect(() => {

        async function getPostImg() {
            try {
                await axios.get(`${MEDIA_API_URL}/${post.featured_media}`)
                    .then(function (response) {
                    
                        setPostImg(response.data);
                        const img = response.data;
                        const postValue = {post:{post}, media:{img}};
                        
                    })

            } catch (error) {
                console.error(error);
            }
        };

        getPostImg();
    }, []);


    function handleView()
    {
        navigate(`/blog/post/${post.slug}`);
    }

    return (
        <div 
            onClick={()=> handleView()}
            className='flex flex-col mt-10 items-center justify-cente cursor-pointer'>
           
                <div className='flex mb-12 justify-center items-center'>
                <img className=" shadow-xl w-[50rem] h-[20rem] md:w-[500px] md:h-[400px]  object-cover  rounded" src={postImg ? postImg.source_url : '/src/assets/loading-svgrepo-com.png'} />
                </div>
                <div className=' w-full flex flex-col justify-center md:w-[500px]'>
                    <a className="font-mont text-[2rem] text-2xl text  text-[#245c74]">{post.title.rendered}</a>
                </div>
         
       
        </div>
    );
}