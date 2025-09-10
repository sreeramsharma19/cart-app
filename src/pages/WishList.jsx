import React from 'react'
import Header from '../components/Header'


function WishList() {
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
          <div className='flex justify-evenly my-2'>
              <button> <i className='fa-solid fa-heart-circle-xmark text-red-600'></i> </button>
              <button> <i className='fa-regular fa-cart-plus text-green-500'></i> </button>
          </div>
         </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default WishList