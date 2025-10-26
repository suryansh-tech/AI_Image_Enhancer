import axios from 'axios';
const API_KEY = "wx69tbh5ftfdk8u4h";
const BASE_URL = "https://techhk.aoscdn.com/";


export const enhancedImageAPI = async (file) =>{
    try {
        const taskId = await uploadImage(file);
        // console.log("image upload Successful", taskId);

        const enhancedImageData = await PollforEnhancedImage(taskId);
        // console.log("enhanced image data", enhancedImageData);

        return enhancedImageData;
        
    } catch (error) {
        console.log("error in enhancing",error.message);
    }
};


const uploadImage = async (file) => {
    // code to upload image
    // /api/tasks/visual/scale - POST
    const formData = new FormData();
    formData.append("image_file",file);


    const { data } = await axios.post(`${BASE_URL}/api/tasks/visual/scale`, formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
                "X-API-KEY": API_KEY,
            },
        }
    );

    // console.log(data);
    if(!data?.data?.task_id) {
        throw new Error("Failed to upload image! Task ID not found");
    }


    return data.data.task_id;
};

// pooling the enhnaced image when it goes for processing...
const PollforEnhancedImage = async (taskId, retries=0) => {
    const result = await fetchenhancedImage(taskId);


    if(result.state === 4){
        console.log("processing.....");

        if(retries >= 3){
            alert("Max retries reached. Please try again later");
        }

        // wait and call again after 2 sec
        await new Promise((res) => setTimeout(res, 2000));

        // call again the fun
        return PollforEnhancedImage(taskId, retries+1);
    }
    return result;
}

const fetchenhancedImage = async (taskId) => {
    // fetch enhanced image
    // /api/tasks/visual/scale/{task_id} - GET
    const { data } = await axios.get(`${BASE_URL}/api/tasks/visual/scale/${taskId}`,
        {
            headers:{
                "X-API-KEY": API_KEY,
            },
        }
    )

    if(!data?.data){
        throw new Error("Failed to fetch enhanced image! Image not found");
    }

    return data.data;
};




