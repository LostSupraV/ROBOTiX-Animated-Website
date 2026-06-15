import React from 'react'

const Contact_tile = ({title, about, element, svg}) => {
  return (
    <div className='flex border-2 p-4 hover:border-violet-200 rounded-2xl w-[90%] duration-500 ease-in-out hover:-translate-y-1 gap-6'>
      <div className='size-fit p-3 bg-violet-200 rounded-xl'>
        {svg}
      </div>
        <div className='text-violet-200'>
            <h1 className='font-bold font-general text-3xl'>{title}</h1>
            <p className='font-circular-web'>{about}</p>
            {element}
        </div>
    </div>
  )
}

export default Contact_tile
