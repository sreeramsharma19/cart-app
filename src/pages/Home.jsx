import React, { useEffect } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { fetchAllProducts } from '../redux/slices/productSlice'


function Home() {
  const dispatch = useDispatch()
  const {loading,error,allProducts} = useSelector((state)=>state.productReducer)
  console.log(loading,error,allProducts);
  
  useEffect (()=>{
    dispatch(fetchAllProducts())
  },[])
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