import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FaHeart, FaStar } from 'react-icons/fa';
import { useParams } from 'react-router-dom'

export default function ProductDetial() {




  const { slug } = useParams('');

  const [multimage, setmultimage] = useState([])
  const [prodeuctdetails, setprodeuctdetails] = useState([])
  const [mainimage, setmainimage] = useState('')

console.log(mainimage)
  let main = multimage[0]
  let details = () => {
    axios.get(`https://www.wscubetech.co/ecommerce-api/productdetails.php?slug=${slug}`)
      .then((res) => {
        setprodeuctdetails(res.data.product)
        setmultimage(res.data.product.multiple_images)



      })
  }
  useEffect(() => {
    details();
  }, [])



  return (
    <>



      <div className='max-w-5xl mx-auto  grid grid-cols-1 md:grid-cols-2 py-10 gap-6 '>



        <div className='  rounded'>
          <div className='h-93 shadow-sm shadow-cyan-300'>

            <img className='w-[350px] mx-auto' src={mainimage ? mainimage : main} alt="ds" />

          </div>


          <div className='flex gap-2 mt-5'>

            <div className=' flex gap-2'>

              {multimage.map((img, i) => (

                <div key={i} className='w-30 overflow-hidden  mt-2 rounded shadow'  >

                  <img className='pt-2 hover:scale-120 duration-200 hover:cursor-pointer ' src={img} alt="ds" onClick={() => setmainimage(img) }/>
                </div>
              ))}

            </div>


          </div>
        </div>


        <div className='px-6 py-6 text-[20px]  '>
          <h2 className='py-4 text-3xl font-bold text-blue-700'> {prodeuctdetails.name} </h2>
          <p>Rating :{prodeuctdetails.rating}  </p>
          <div className='flex text-neutral-600 gap-3 py-2'><p>Catagory : {prodeuctdetails.category}</p> <p> Brand : {prodeuctdetails.brand}</p></div>
          <div className='flex gap-6 px-2'> <p className='text-2xl font-bold'>Rs :  {prodeuctdetails.price}</p>
            <p className='text-green-700'>Discountpercentage : {prodeuctdetails.discount_percentage} % Off </p>
          </div>

          <p className='py-2 line-clamp-4 text-start'> {prodeuctdetails.description} </p>

          <div className='flex justify-between py-3 px-3'>

            <div className='flex gap-3'>
              <button className='text-[18px] font-medium py-2 px-5 rounded text-white bg-red-600 hover:bg-red-700 hover:cursor-pointer flex items-center '> <FaHeart />
              </button>
              <button className='text-[18px] font-medium py-2 px-5 rounded text-white bg-cyan-600 hover:bg-cyan-700 hover:cursor-pointer'>buy</button></div>
            <button className='text-[18px] font-medium py-2 px-1 rounded text-white bg-green-500 hover:bg-green-700 hover:cursor-pointer'> Add to cart + </button>
          </div>



        </div>

      </div>


    </>

  )
}
