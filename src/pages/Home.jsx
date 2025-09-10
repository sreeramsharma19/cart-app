import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'


function Home() {
  return (
    <>
    <Header/>
    <div style={{paddingTop:'100px'}} className='mx-5'>
      <div className="grid grid-cols-4 gap-4">
        <div className='rounded p-2 shadow'>
         {/* image */}
         <img height={'200px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQGT5Cz1Q6CsSceUIia6leX4v9C_LakibfYA&s" alt="" />
         <div className='text-center'>
          {/* title */}
          <h3 className='text-xl'>title</h3>
          {/* link */}
          <Link to={`/id/view`}className=' bg-sky-700 p-1 rounded text-white mt-3 inline-block'>View More</Link>
         </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Home