import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'


function Cart() {
  return (
    <>
      <Header />
      <div style={{ paddingTop: '100px' }} className='mx-5'>
        <h1 className='text-5xl font-bold my-5'>Cart Summary</h1>
        <div className="grid grid-cols-3 gap-4 ">
          <div className='col-span-2 rounded shadow p-5'>
            <table className='table-auto w-full'>
              <thead>
                <tr>
                  <td className='font-semibold'>#</td>
                  <td className='font-semibold'>Name</td>
                  <td className='font-semibold'>Image</td>
                  <td className='font-semibold'>Quantity</td>
                  <td className='font-semibold'>Price</td>
                  <td className='font-semibold'>..</td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>title</td>
                  <td><img height={'90px'} width={'90px'} src="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-air-finish-unselect-gallery-3-202509_GEO_EMEA?wid=5120&hei=2880&fmt=webp&qlt=90&.v=NUpaQVl1bitSNmJWZUdKdi9QZHhsR3J2UHBBV3orM3VMYVQ4cFJXZmQxV0UrcUlEbEh2Rk1sa0ZoRVdlT2JpTnkwdVFSV09pcktsRHViVExZS1gwS3c3b3pFWnhZZ2g0M0pRR0pEdHVSRUhmTXBmdTlhUHZML1V0ZmVaYUlBQzhucjJmaXlqLzNtS210andxcnpxTmhR&traceId=1" alt="" /></td>
                  <td>
                    <div className='flex'>
                      <button className='font-bold'>-</button>
                      <input className='border p-1 mx-3 rounded' style={{ width: '40px' }} type="text" value={10} readOnly />
                      <button className='font-bold'>+</button>
                    </div>
                  </td>
                  <td>&1445 USD</td>
                  <td> <button><i className='fa-solid fa-trash text-red-500' ></i></button></td>
                </tr>
              </tbody>
            </table>
            <div className='float-right mt-4'>
              <button className='bg-red-500 text-white  p-1 rounded mx-2'>Empty Cart</button>
              <Link to={'/'} className = 'bg-sky-700 text-white  p-1 inline-block rounded mx-2'>Shop More</Link>
            </div>
          </div>

        <div className='col-span-1 rounded shadow p-5'>
              <h2 className='font-bold text-2xl'> Total Amount : <span className='text-red-500'>$500</span> </h2>
              <hr />
              <button className="rounded bg-green-600 p-2 text-white mt-4 w-full">CHECK OUT</button>
        </div>

        </div>
        <div>

        </div>

      </div>
    </>

  )
}

export default Cart