import React, { createContext, useEffect, useState } from 'react'

const CartApi = createContext();

export default function ContextFile({ children }) {

    const data = JSON.parse(localStorage.getItem('velar'))

    const [Itemscart, setItemscart] = useState(data || []);

    const [Login, setlogin] = useState(false)
   

    useEffect(() => {

       
       
        localStorage.setItem('velar', JSON.stringify(Itemscart));


    }, [Itemscart])




    const DataApi = { Itemscart, setItemscart,Login, setlogin};




    return (

        <>
            <CartApi.Provider value={DataApi}>

                {children}

            </CartApi.Provider>
        </>
    )
}
export { CartApi };
