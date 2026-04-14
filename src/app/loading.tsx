import React from 'react'
import { PropagateLoader } from 'react-spinners'

export default function loading() {
  return (
    <>
    <div className='h-screen flex items-center bg-gray-300 justify-center'>
        <PropagateLoader />

    </div>
      
    </>
  )
}
