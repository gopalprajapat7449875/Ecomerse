import React, { useContext, useState } from 'react'
import { CartApi } from './comoncontext/ContextFile'
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Mycart() {
  const { Itemscart, setItemscart,Login, setlogin } = useContext(CartApi)


  const navigat = useNavigate()

  const Total = Itemscart.reduce((Accumineter, v) => Accumineter + v.Price * v.qty, 0)

  const tax = Total * 0.18;

  const deliverycharge = 90

  const Grantotal = Total + tax + deliverycharge
  console.log(Total)






  let Qtyplus = (id) => {
    setItemscart(jaan =>
      jaan.map(don => (

        don.id === id ? { ...don, qty: don.qty + 1 } : don
      ))
    )
  }


  let Qtyminus = (id) => {
    setItemscart(jaan =>
      jaan.map(don => (

        don.id === id && don.qty > 1 ? { ...don, qty: don.qty - 1 } : don
      ))
    )
  }



  let RemoveItems = (id) => {
    setItemscart(
      Itemscart.filter(v =>
        v.id !== id

      )
    )
  }

  let LetCheckout =()=>{
if(Login){
navigat('/checkout')
} else{
  toast('Plese login First')
}


  }
  return (
    <>

      <div className='p-3 max-w-5xl mx-auto'>
        <h2 className=' py-2 border-b mb-3'>Home/My-Cart</h2>
        <div className=' grid grid-cols-[70%_auto]' >
          <div>
            {Itemscart.map((v, i) => (


              <div key={i} >
                <div className='w-[90%] my-4 border rounded-lg'>


                  <div className='grid grid-cols-[40%_auto]'>

                    <div className='p-2 w-[200px] mx-auto'>
                      <img className='w-full' src={v.image} alt={v.name} />
                    </div>
                    <div className='py-4 px-2 leading-8'>


                      <h3 className='text-2xl font-bold text-blue-500'>  {v.name}</h3>
                      <p className=' text-[18px] font-bold'>  Price : Rs {v.Price}</p>
                      <p > Discount : { } %<span className='text-green-500'> { }</span> </p>
                      <p className='my-0.5'>Quntity : {v.qty}</p>


                      <div className='flex justify-between items-center  '>
                        <div className='border rounded flex items-center w-25  px-1 justify-between ' >

                          <button

                            className='mx-auto ' onClick={() => Qtyminus(v.id)} >-</button>

                          <span className='border-x px-4' > {v.qty}</span>

                          <button

                            className='mx-auto' onClick={() => Qtyplus(v.id)}>+</button>

                        </div>
                        <p className='text-[18px ] font-medium ' >   Rs. :  {v.Price * v.qty}

                        </p>

                        <button className='border rounded px-2 py-0.5 bg-red-400 text-shadow-white text-white font-bold' onClick={() => RemoveItems(v.id)}>Remove</button>

                      </div>

                    </div>
                  </div>

                </div>

              </div>

            ))}
          </div>


          <div className='border h-90 mt-4 rounded-lg p-2 leading-9 '>
            <h2 className='text-neutral-700 text-center' >Invoice Summery  </h2>
            <p className='text-[18px] font-bold' >Price  : Rs  {Total} </p>
            <p className='text-[18px] ' >Discount : <span className=' text-green-700' > { } %   </span></p>
            <p className='text-[18px] ' > Savings  :   <span className=' text-green-700'>  { }  </span>  </p>
            <p className='text-[18px] ' > Tax :    <span className=' '>  {tax}  </span>  </p>
            <p className='text-[18px] ' > Deliverycharge :    <span className=' '>  {deliverycharge}  </span>  </p>
            <p className='text-[18px] font-bold'> Total Amount  : {Math.round(Grantotal)} </p>
           

              <button 
              onClick={LetCheckout}
              className=' mx-15 rounded-2xl my-2 cursor-pointer   px-12 hover:bg-neutral-700 bg-neutral-900 text-white'>Checkout</button>
         

            <a href="/"><p className='underline text-blue-700 text-[14px] text-center '> Continue Shoping </p></a>
          </div>

        </div>


      </div>


    </>
  )
}
