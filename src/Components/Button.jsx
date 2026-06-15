import React from 'react'

const Button = ({content, bgColor}) => {
  return (
    <div>
      <button className={`w-fit px-10 py-2 absolute ${bgColor} bg-violet-100 cursor-pointer rounded-4xl mt-2`}>{content}</button>
    </div>
  )
}

export default Button
