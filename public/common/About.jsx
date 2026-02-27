import React from 'react'
import { FaAngleDoubleRight } from 'react-icons/fa'
import { FaMicrochip } from 'react-icons/fa6'
import { GiConfirmed } from 'react-icons/gi'
import { MdSecurity } from 'react-icons/md'
import { RiBox3Line } from 'react-icons/ri'

export default function About() {
  return (
    <>

      <div className='max-w-5xl mx-auto'>
        <section>
          <div className='grid  md:grid-cols-2 py-[150px]'>
            <div className=' me-3 '>
              <h2 className='text-6xl/[1.1] font-[950] hight-10 tracking-tight'> Useful Tools <br /> to <span className='text-purple-900'>Help You Build <br /> Faster.</span></h2>
              <p className='py-4 text-neutral-600 text-[18px]'>It's never been easier to build beautiful websites that convey your message and tell your story.</p>

              <div className='flex items-center '>
                <button className='py-3.5 px-5.5 text-white mx-2.5 rounded flex text-xl gap-2.5 bg-purple-700 hover:bg-purple-900 items-center'>Try it Free <span><FaAngleDoubleRight /></span>
                </button>
                <button className='py-3.5 px-5.5 text-neutral-600 mx-2.5 rounded text-xl bg-neutral-200 hover:bg-neutral-400 '> Learn more</button>
              </div>
            </div>
            <div className='ms-3'>
              <img className='rounded mt-5 ' src="/src/assets/lap.jpg" alt="laptop" />
            </div>

          </div>
        </section>

        <section>

          <div className='grid grid-cols-1 md:grid-cols-2 py-6'>

            <div>
              <img className='w-[68%] mx-auto' src="/src/assets/productivity.png" alt="productivity" />
            </div>

            <div className='py-6 px-3'>
              <h4 className='text-3xl font-[600] py-2'>Boost Productivity
              </h4>
              <p className='text-[17px] py-3.5 text-neutral-500'>
                Build an atmosphere that creates productivity in your organization and your company culture.


              </p>
              <ul className='py-2 gap-3'>
                <li className='flex items-center gap-2.5 py-2 text-neutral-400'><div className=' w-7 h-7 rounded-[50%] bg-yellow-300'> <GiConfirmed className='text-white text-[28px] border-yellow-300' />
                </div><p> Maximize productivity and growth
                  </p></li>
                <li className='flex items-center gap-2.5 py-2  text-neutral-400'><div className=' w-7 h-7 rounded-[50%] bg-yellow-300'> <GiConfirmed className='text-white text-[28px] border-yellow-300' />
                </div><p> Speed past your competition
                  </p></li>
                <li className='flex items-center gap-2.5 py-2  text-neutral-400 '><div className=' w-7 h-7 rounded-[50%] bg-yellow-300'> <GiConfirmed className='text-white text-[28px] border-yellow-300' />
                </div><p> Learn the top techniques
                  </p></li>
              </ul>
            </div>


          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 py-10'>

            <div className='py-6 px-4 '>
              <h4 className='text-3xl font-[600] py-2'>Automated Tasks

              </h4>
              <p className='text-[17px] py-3.5 text-neutral-500'>
                Save time and money with our revolutionary services. We are the leaders in the industry.


              </p>
              <ul className='py-2 gap-3'>
                <li className='flex items-center gap-2.5 py-2 text-neutral-400'><div className=' w-7 h-7 rounded-[50%] bg-yellow-300'> <GiConfirmed className='text-white text-[28px] border-yellow-300' />
                </div><p>  Automated task management workflow

                  </p></li>
                <li className='flex items-center gap-2.5 py-2  text-neutral-400'><div className=' w-7 h-7 rounded-[50%] bg-yellow-300'> <GiConfirmed className='text-white text-[28px] border-yellow-300' />
                </div><p>  Detailed analytics for your data

                  </p></li>
                <li className='flex items-center gap-2.5 py-2  text-neutral-400 '><div className=' w-7 h-7 rounded-[50%] bg-yellow-300'> <GiConfirmed className='text-white text-[28px] border-yellow-300' />
                </div><p>  Some awesome integrations

                  </p></li>
              </ul>
            </div>

            <div>
              <img className='w-[68%] mx-auto' src="/src/assets/settings.png" alt="productivity" />
            </div>
          </div>
        </section>
      </div>
      <section className='bg-gray-100 py-7'>
        <div className='max-w-5xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 py-10'>

            <div className='py-6 px-4 '>
              <h4 className='text-3xl font-[600] py-2'>Jam-packed with all the tools you need to succeed!

              </h4>
              <p className='text-[17px] py-3.5 text-neutral-500'>
                It's never been easier to build a business of your own. Our tools will help you with the following:



              </p>
              <ul className='py-2 gap-3'>
                <li className='flex items-center gap-4 py-2 text-neutral-400'>

                  <div className='text-3xl  text-pink-600 '><FaMicrochip />
                  </div>

                  <p> Faster Processing and Delivery
                  </p>

                </li>
                <li className='flex items-center gap-4 py-2 text-neutral-400'>

                  <div className='text-3xl  text-yellow-400'><RiBox3Line />
                  </div>

                  <p> Out of the Box Tracking and Monitoring
                  </p>

                </li>
                <li className='flex items-center gap-4 py-2 text-neutral-400'>

                  <div className=' text-3xl text-green-600'> <MdSecurity />
                  </div>

                  <p> 100% Protection and Security for Your App
                  </p>

                </li>


              </ul>
            </div>

            <div>
              <img className='w-[95%] hover:translate-x-3 hover:cursor-pointer  mx-auto' src="/src/assets/feature-graphic.png" alt="productivity" />
            </div>
          </div>
        </div>

      </section>
      <section className='bg-white py-12'>
        <h5 className='text-center text-2xl text-pink-600'>Don't just take our word for it

        </h5>
        <div className=' flex items-center justify-center'> <h3 className='text-5xl font-black border-b-2  border-b-pink-200 pb-8'>See what others are saying
        </h3><span className='text-gray-300 ps-9 -translate-y-20 text-9xl font-bold'>,,</span></div>
        <div className='gird sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 flex sm:block lg:flex  gap-2.5 py-6 px-3.5'>

          <div className='py-5  px-7'>
            <div className='flex items-center gap-7 ps-2 '><img className='w-15 h-15 rounded-[50%] ' src="/src/assets/photo1.jpg" alt="photo" /> <div> <h5 className='text-[18px] font-medium'>John Doe
            </h5><p className='text-neutral-400'>CEO of Something

              </p></div></div>
            <div><p className='text-neutral-400 py-4'>"This is a no-brainer if you want to take your business to the next level. If you are looking for the ultimate toolset, this is it!"
            </p></div>
          </div>
          <div className='py-5 px-7 border-x-1 border-gray-300'>
            <div className='flex items-center gap-7 ps-2 '><img className='w-15 h-15 rounded-[50%] ' src="/src/assets/photo3.jpg" alt="photo" /> <div> <h5 className='text-[18px] font-medium'>Jane Doe

            </h5><p className='text-neutral-400'>CTO of Business



              </p>
            </div>
            </div>
            <div><p className='text-neutral-400 py-4'>"Thanks for creating this service. My life is so much easier. Thanks for making such a great product."
            </p>
            </div>
          </div>
          <div className='py-5  px-7'>
            <div className='flex items-center gap-7 ps-2 '><img className='w-15 h-15 rounded-[50%] ' src="/src/assets/photo2.jpg" alt="photo" /> <div> <h5 className='text-[18px] font-medium'>John Smith

            </h5><p className='text-neutral-400'>Creator of Stuff



              </p>
            </div>
            </div>
            <div><p className='text-neutral-400 py-4'>"Packed with awesome content and exactly what I was looking for. I would highly recommend this to anyone."</p>
            </div>
          </div>

        </div>
      </section>
      <section className='max-w-5xl mx-auto pt-8 pb-20' >

        <h4 className='text-center text-4xl py-3'></h4>
        <p className='text-center text-2xl py-2'></p>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 rounded-2xl shadow-xl  shadow-gray-400 '>

          <div className=' px-6 py-8 text-center'>
            <h6 className='text-2xl font-medium py-3'>Basic</h6>

            <p className=''>The basic plan is a good fit for smaller teams and startups</p>

            <div className='flex items-center gap-2.5 py-4 justify-center'>
              <p className='text-5xl font-bold'>$19 </p>

              <div className='text-[14px] text-neutral-400 px-2.5 py-3 gap-1'>
                <p>per user</p>

                <p>per month</p>

              </div>

            </div>
            <button className=' text-[20px]  my-5 border-1 py-4 border-green-500 text-green-500 hover:bg-green-500 hover:cursor-pointer hover:text-white py-3 px-15 rounded'>Select Plan </button>
          </div>
          <div className=' px-6 py-8 text-center bg-neutral-100 border-x-1 border-green-200'>
            <h6 className='text-2xl font-medium py-3'>Plus
            </h6>

            <p className=''>The plus plan is a good fit for medium-size to larger companies

            </p>

            <div className='flex items-center gap-2.5 py-4 justify-center'>
              <p className='text-5xl font-bold'>$39 </p>

              <div className='text-[14px] text-neutral-400 px-2.5 py-3 gap-1'>
                <p>per user</p>

                <p>per month</p>

              </div>

            </div>
            <button className='text-[20px] py-4  my-5 bg-green-500 text-white  px-15 rounded'>Select Plan </button>
          </div>
          <div className=' px-6 py-8 text-center'>
            <h6 className='text-2xl font-medium py-3'>Pro</h6>

            <p className=''>The pro plan is a good fit for larger and enterprise companies.

            </p>

            <div className='flex items-center gap-2.5 py-4 justify-center'>
              <p className='text-5xl font-bold'>$59 </p>

              <div className='text-[14px] text-neutral-400 px-2.5 py-3 gap-1'>
                <p>per user</p>

                <p>per month</p>

              </div>

            </div>
            <button className='text-[20px] my-5 border-1 py-4 border-green-500 text-green-500 hover:bg-green-500 hover:cursor-pointer hover:text-white  px-15 rounded'>Select Plan </button>
          </div>
        </div>
      </section>

    </>
  )
}
