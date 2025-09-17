import React from 'react'
import Header from '../components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removeWishlistItem } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'

function WishList() {
  const ourWishlist = useSelector(state => state.wishlistReducer)
  const userCart = useSelector(state => state.cartReducer)   // 👈 added this
  const dispatch = useDispatch()
  
    const handleCart = (product) => {
      dispatch(removeWishlistItem(product?.id))
      const existingProduct = userCart?.find(item => item.id == product.id)
      if (existingProduct) {
        alert('Product already exists in your cart')
      } else {
        dispatch(addToCart(product))   // 👈 add product if not in cart
        alert('Product added to cart successfully')
      }
    }

  return (
    <>
      <Header />
      <div style={{ paddingTop: '100px' }} className="mx-5">
        <div className="grid grid-cols-4 gap-4">
          {
            ourWishlist?.length > 0 ? (
              ourWishlist.map(product => (
                <div key={product.id} className='rounded p-2 shadow'>
                  {/* image */}
                  <img
                    height={'200px'}
                    src={product?.thumbnail || "https://via.placeholder.com/200"}
                    alt={product?.title}
                  />
                  <div className='text-center'>
                    {/* title */}
                    <h3 className='text-xl'>{product?.title}</h3>
                    <div className='flex justify-evenly my-2'>
                      <button>
                        <i onClick={()=>dispatch(removeWishlistItem(product?.id))} className='fa-solid fa-heart-circle-xmark text-red-600'></i>
                      </button>
                      <button>
                        <i onClick={()=>handleCart(product)} className='fa-regular fa-heart text-green-500'></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className='text-center font-bold my-10'>Wishlist is empty.</p>
            )
          }
        </div>
      </div>
    </>
  )
}

export default WishList
