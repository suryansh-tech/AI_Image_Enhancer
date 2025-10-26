import React, { useEffect, useState } from 'react'
import ImageUpload from './ImageUpload'
import ImagePreview from './ImagePreview'
import { enhancedImageAPI } from '../utils/enhancedImageAPI'

const Home = () => {
    const [uploadImage, setUploadImage] = useState(null);
    const [enhancedImage, setenhancedImage] = useState(null);
    const [loading, setloading] = useState(false);

    // image handler
    const uploadimageHandler = async (file) => {
        setUploadImage(URL.createObjectURL(file));
        setloading(true);

        try {
            // code which may produce erroe
            const enhancedURL = await enhancedImageAPI(file);
            setenhancedImage(enhancedURL);
            setloading(false);
        } catch (error) {
            // code to handle the error and show msg
            console.log(error);
            alert("Server is facing so many requests")
        } finally {
            setloading(false);
        }
    }


    // cleanup to avoid memory leaks
    useEffect(()=>{
        return ()=>{
            if(uploadImage) URL.revokeObjectURL(uploadImage);
        };
    },[uploadImage]);

  return (
    <>
      <ImageUpload uploadimageHandler={uploadimageHandler}/>
      <ImagePreview 
        loading={loading}
        uploaded={uploadImage}
        enchanced={enhancedImage?.image} //agar enhancedImage null ya undefined hai to code crash nahi karega, seedha undefined return karega. Agar value exist karti hai to uska .image property return karega.
      />
    </>
  )
}

export default Home
