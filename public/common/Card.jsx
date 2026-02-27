import React,{ useContext }  from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { CartApi } from './comoncontext/ContextFile'


export default function Card({ id, slug, image, namee, description, price }) {

const{Itemscart, setItemscart}  =  useContext(CartApi)

  let Valentine = () => {

    let CartObj = {
      id: id,
      name: namee,
      Price: price,
      image:image,
      qty: 1

    }
setItemscart([...Itemscart,CartObj]);
toast.success('Item Added in Cart')


  }

  return (

    <>
      

        <div key={id} className="bg-neutral-primary-soft block my-4 rounded max-w-sm mx-2 p-6 border border-default rounded-base shadow-xs  hover:scale-105 duration-200 overflow-hidden">
         <Link to={`/product/${slug}`} > <div>
            <img className="rounded-base  mx-auto" src={image} alt={namee} />
          </div></Link>
          <div >
            <h5 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading line-clamp-1">{namee}</h5>
          </div>
          <p className="mb-6 text-body line-clamp-2"> {description}</p>
          <div className='flex justify-between items-center'>   <p>Price {price} ₹</p>  <button onClick={Valentine} className='text-[18px] font-medium py-2 px-1 rounded text-white bg-green-500 hover:bg-green-700 hover:cursor-pointer'> Cart + </button> </div>
        </div>
     
    </>
  )
}
