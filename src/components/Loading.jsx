import React from 'react'

const Loading = () => {
  return (
    <div className='h-full flex items-center justify-center pb-5'>
      <div className='w-12 h-12 border-3 border-red-700 rounded-full animate-spin border-t-transparent '></div>
    </div>
  )
}

export default Loading
