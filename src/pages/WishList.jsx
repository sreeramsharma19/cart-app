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
         <img height={'200px'} src="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-air-finish-unselect-gallery-3-202509_GEO_EMEA?wid=5120&hei=2880&fmt=webp&qlt=90&.v=NUpaQVl1bitSNmJWZUdKdi9QZHhsR3J2UHBBV3orM3VMYVQ4cFJXZmQxV0UrcUlEbEh2Rk1sa0ZoRVdlT2JpTnkwdVFSV09pcktsRHViVExZS1gwS3c3b3pFWnhZZ2g0M0pRR0pEdHVSRUhmTXBmdTlhUHZML1V0ZmVaYUlBQzhucjJmaXlqLzNtS210andxcnpxTmhR&traceId=1" alt="" />
         <div className='text-center'>
          {/* title */}
          <h3 className='text-xl'>title</h3>
          <div className='flex justify-evenly my-2'>
              <button> <i className='fa-solid fa-heart-circle-xmark text-red-600'></i> </button>
              <button> <i className='fa-regular fa-heart text-green-500'></i> </button>
          </div>
         </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default WishList