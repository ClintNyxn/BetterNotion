import React from 'react'

const line = (prop) => {
  return (
    <tr {...prop} className='w-full h-3 bg-amber-200'>
        <input className='w-full' type="text" />
    </tr>
  )
}

export default line