import React, { useContext } from 'react'
import { CartApi } from './comoncontext/ContextFile';

export default function CheckoutPage() {

    const { Itemscart, } = useContext(CartApi)

    const Total = Itemscart.reduce((Accumineter, v) => Accumineter + v.Price * v.qty, 0)

    const tax = Total * 0.18;

    const deliverycharge = 90

    const Grantotal = Total + tax + deliverycharge
    return (
        <>
            <div className='max-w-5xl mx-auto py-5 px-3 '>

                <div className='grid grid-cols-3 gap-4'>

                    <div className='col-span-2   bg-linear-to-l from-violet-500 to-cyan-600 rounded'>

                        <form action="submit" className='p-3 text-white  '>

                            <div className=' gap-2 ps-1.5'>
                                <div className='flex flex-col w-145 my-2 mx-6'>
                                    <label htmlFor=""> Name</label>
                                    <input type="text" className='bg-white text-black text-[14px] py-1 outline-none rounded px-1' placeholder='Enter Name' />
                                </div>
                                <div className='flex flex-col w-145 my-2 mx-6'>
                                    <label htmlFor=""> Email</label>
                                    <input type="text" className='bg-white text-black text-[14px] py-1 outline-none rounded px-1' placeholder='Enter Name' />
                                </div>
                                <div className='flex flex-col w-145 my-2 mx-6'>
                                    <label htmlFor=""> Phone Number</label>
                                    <input type="tel"  className='bg-white text-black text-[14px] py-1 outline-none rounded px-1' placeholder='Enter Name' />
                                </div>
                                <div className='flex flex-col w-145 my-2 mx-6'>
                                    <label htmlFor=""> Address</label>
                                    <textarea type="text" className='bg-white text-black text-[14px] py-1 outline-none rounded px-1' placeholder='Enter Name' />
                                </div>
                               
                            </div>

                            <div className='  text-center my-3'>

                                <button className='py-1 font-bold px-5 text-[18px] hover:cursor-pointer bg-green-500 text-white rounded-xl'>Submit</button>
                            </div>


                        </form>

                    </div>

                    <div className='col-span-1    rounded'>
                        <div className='border h-90 mt-4 rounded-lg p-2 leading-9 '>
                            <h2 className='text-neutral-700 text-center' >Invoice Summery  </h2>
                            <p className='text-[18px] font-bold' >Price  : Rs  {Total} </p>
                            <p className='text-[18px] ' >Discount : <span className=' text-green-700' > { } %   </span></p>
                            <p className='text-[18px] ' > Savings  :   <span className=' text-green-700'>  { }  </span>  </p>
                            <p className='text-[18px] ' > Tax :    <span className=' '>  {tax}  </span>  </p>
                            <p className='text-[18px] ' > Deliverycharge :    <span className=' '>  {deliverycharge}  </span>  </p>
                            <p className='text-[18px] font-bold'> Total Amount  : {Math.round(Grantotal)} </p>


                            <button

                                className=' mx-15 rounded-2xl my-2 cursor-pointer   px-12 hover:bg-neutral-700 bg-neutral-900 text-white'>Buy Now</button>
                            <a href="/"><p className='underline text-blue-700 text-[14px] text-center '> Continue Shoping </p></a>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}
