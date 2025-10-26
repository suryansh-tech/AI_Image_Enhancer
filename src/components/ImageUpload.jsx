const ImageUpload = (props) => {

  const shwohandler = (e) => {
    const file = e.target.files[0];
    if(file){
        props.uploadimageHandler(file);
    }
  }

  return (
    <div className='bg-white shadow-lg px-6 py-5 rounded-2xl w-full max-w-[80%] md:max-w-1/5'>
      <label htmlFor='fileinput' className='block w-full cursor-pointer border-2 border-dashed border-gray-300 rounded-lg p-5 text-center hover:border-blue-500 transition-all'>
        <input type="file" id='fileinput' className='hidden' onChange={shwohandler}/>
        <p className='text-gray-600 tracking-tight text-sm font-medium'>Click or Drag to upload the image</p>
      </label>
    </div>
  )
}

export default ImageUpload
