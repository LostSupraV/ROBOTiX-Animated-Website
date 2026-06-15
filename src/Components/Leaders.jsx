import React from 'react'
import Person from './Person';
import Button from './Button';
import leader_data from '../data/leader_data';

const Leaders = () => {
  return (
    <div>
      <div>
        <h1 className='font-zentry mt-20 text-center leaders-heading text-violet-200'>Meet Our Leaders</h1>
        <p className='font-general text-center text-violet-200'>The passionate individuals driving innovation at RobotiX Club</p>
      </div>
      <div className='grid grid-cols-1 place-items-center mt-10 lg:grid-cols-3 sm:grid-cols-1'>
        {leader_data.map(({src, name, post}, idx) => (
          <Person src={src} name={name} idx={idx} post={post} start={11}/>
        )
        )}
      </div>
    </div>
  )
}

export default Leaders
