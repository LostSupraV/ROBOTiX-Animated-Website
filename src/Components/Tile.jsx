import React from 'react'

const Tile = ({content, data}) => {
  return (
    <div className='w-48 h-30 bg-violet-200 rounded-lg cursor-pointer overflow-hidden flex flex-col justify-center items-center mx-20 hover:border-2 hover:border-amber-300 transition-all duration-500 '>
      <h1 className='text-3xl mb-3 font-general font-bold'>{data}</h1>
      <p className='font-general font-semibold'>{content}</p>
    </div>
  )
}

export default Tile
