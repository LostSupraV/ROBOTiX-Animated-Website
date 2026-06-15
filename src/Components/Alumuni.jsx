import React from 'react'
import alumuni_data from '../data/alumuni_data'
import Person from './Person'
import data2 from '../data/data2'

const Alumuni = () => {
  return (
    <div>
      <div>
        <h1 className='font-zentry mt-20 text-center leaders-heading text-violet-200'>Distinguished Alumni</h1>
        <p className='font-general text-center text-violet-200'>Our alumni have gone on to shape the future at world's leading technology companies and research institutions</p>
      </div>
      <div className="grid grid-cols-1 place-items-center mt-10 lg:grid-cols-3 sm:grid-cols-1">
        {alumuni_data.map(({name, branch, src}, idx)=>(
            <Person name={name} src={src} post={branch} start={14} idx={idx}/>
        ))}
      </div>
      <div>
        <h1 className='text-violet-200 text-center font-circular-web text-4xl mt-5 mb-8'>Achivements</h1>
        <div className="grid lg:grid-cols-3 gap-y-10 place-items-center font-general mx-20 text-violet-200 sm:grid-cols-1">
            {
                data2.map(({data, about}, idx)=>(
                    <div className='flex flex-col items-center'>
                        <h1 className='text-4xl font-bold hover:scale-110 duration-500 ease-in-out'>{data}</h1>
                        <p className='text-[1.2rem]'>{about}</p>
                    </div>
                ))
            }
        </div>
      </div>
    </div>
  )
}

export default Alumuni
