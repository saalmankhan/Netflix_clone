import React from 'react'
import { CiPlay1 } from "react-icons/ci";
import { MdOutlineWatchLater } from "react-icons/md";

const VideoTitle = ({title, overview}) => {
  return (
    <div className='w-screen aspect-video absolute pt-[12%] px-12'>
      <h1 className='text-3xl text-white font-bold'>{title}</h1>
      <p className='text-white my-3 w-1/3'>{overview}</p>
      <div className='flex gap-2 mt-6'>
        <button className='flex items-center gap-1 px-4 py-2 hover:bg-white/60 bg-white rounded cursor-pointer'>
            <CiPlay1/>
            <span>Play</span>
        </button>
        <button className='flex items-center gap-1 px-4 py-2 hover:bg-white/50 bg-gray-300 rounded cursor-pointer'>
            <MdOutlineWatchLater />
            <span>Watch more</span>
        </button>
      </div>
    </div>
  )
}

export default VideoTitle
