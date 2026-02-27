import React, { useEffect, useState } from 'react'

import axios from 'axios';
import { Link } from 'react-router-dom';
import Card from './Card';

export default function Home() {

    const [mendata, setmendata] = useState([]);

    const [womendata, setwomendata] = useState([]);
   

    let Men = (() => {
        axios.get('https://www.wscubetech.co/ecommerce-api/products.php?categories=mens-shirts&limit=4')
            .then((res) => {
                setmendata(res.data.data)
            })
    })
    let Women = (() => {
        axios.get('https://www.wscubetech.co/ecommerce-api/products.php?categories=Tops&limit=4')
            .then((res) => {
                setwomendata(res.data.data)
            })
    })

    useEffect(() => {
        Men();
        Women();
    }, [])


    return (
        <>


            {/* ------------men section---------- */}

            <section>
                <div className='p-3.5'>
                    <div className='text-center py-5 '>
                        <h2 className='text-4xl font-bold mb-3'>Celebration wear for Men
                        </h2>
                        <p className='text-[14px] py-2'>Welcome to Bagtesh Fashion Buy Indian Men's Ethnic suits, Tuxedos, Sherwanis, Nehru jacket, Jodhpurs pants, Blazers, Shirts and much more.</p>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>

                        {
                            mendata.map((item, i) => (

                          <Card key={i} id={item.id} slug={item.slug}  image={item.image} namee={item.name}    description={item.description}   price={item.price} />

                            ))
                        }





                    </div>
                </div>
            </section>

            {/* ------------Women section---------- */}

            <section>
                <div className='p-3.5'>
                    <div className='text-center py-5 '>
                        <h2 className='text-4xl font-bold mb-3'>Celebration wear for Women
                        </h2>
                        <p className='text-[14px] py-2'>Welcome to Bagtesh Fashion Buy Indian Men's Ethnic suits, Tuxedos, Sherwanis, Nehru jacket, Jodhpurs pants, Blazers, Shirts and much more.</p>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3'>

                        {
                            womendata.map((item, i) => (

                                 <Card key={i}  id={item.id} slug={item.slug}  image={item.image} namee={item.name}    description={item.description}   price={item.price} />
                            ))
                        }





                    </div>
                </div>
            </section>


        </>
    )
}
