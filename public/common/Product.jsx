import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FaAngleDown, FaPlus } from 'react-icons/fa'
import { HiAdjustmentsHorizontal } from 'react-icons/hi2'
import { TiMinus } from 'react-icons/ti';
import ResponsivePagination from 'react-responsive-pagination';

// import ReactPaginate from 'react-paginate';
import { Link, Links } from 'react-router-dom'
import Card from './Card';

export default function Product() {
  const [understand, setunderstand] = useState(false);
  const [understandd, setunderstandd] = useState(false);
  const [understanddd, setunderstanddd] = useState(false);
  const [understandddd, setunderstandddd] = useState(false);

  const [product, setproduct] = useState([]);
  const [catgory, setcatgory] = useState([]);
  const [catgoryfilterdata, setcatgoryfilterdata] = useState([]);
  const [brandfilterdata, setbrandfilterdata] = useState([]);
  const [pricefilterdata, setpricefilterdata] = useState([]);
  const [discountfilterdata, setdiscountfilterdata] = useState('');
  const [brand, setbrand] = useState([])
  const [limit, setlimit] = useState('')
  const [searchname, setsearchname] = useState('');
  const [sort, setsort] = useState('')
  const[currentPage,setCurrentPage]=useState(1)
const[totalpage,settotalpage]=useState()




  let catdata = () => {
    axios.get(`https://www.wscubetech.co/ecommerce-api/categories.php`)
      .then((res) => {
        setcatgory(res.data.data)
      })
  }

  let branddata = () => {
    axios.get(`https://www.wscubetech.co/ecommerce-api/brands.php`)
      .then((res) => {
        setbrand(res.data.data)
      })
  }
  let catagoryfilter = (e) => {

    let valuee = e.target.value;
    let check = e.target.checked;


    setcatgoryfilterdata((hello) => (
      check
        ?
        [...hello, valuee]

        : hello.filter((v) => v !== valuee)

    ))

  }
  let brandfilter = (e) => {

    let valuee = e.target.value;
    let check = e.target.checked;

    setbrandfilterdata((prew) => (
      check
        ?
        [...prew, valuee]

        : prew.filter((v) => v !== valuee)

    ))
  }
let inputdataa=(e)=>{
let a = e.target.product_name.value;
setsearchname(a)
}


  let productdata = () => {
    axios.get('https://www.wscubetech.co/ecommerce-api/products.php',
      {
        params: {

          page: currentPage,
          limit: limit && 12,
          sorting: sort,
          price_from: pricefilterdata.min,
          price_to: pricefilterdata.max,
          discount_from: discountfilterdata.min,
          discount_to:discountfilterdata.max,
          name: searchname,
          rating: null,
          brands: brandfilterdata.join(","),
          categories: catgoryfilterdata.join(","),
        }

      })
      .then((res) => {
        setproduct(res.data.data)
        setlimit(res.data.limit)
settotalpage(res.data.total_pages)
      })
  }



  useEffect(() => {

    catdata();
    branddata();

  }, [])


useEffect(() => {
setCurrentPage(1)
  
  }, [catgoryfilterdata, sort, pricefilterdata,searchname, brandfilterdata,discountfilterdata])

  useEffect(() => {
    productdata();
  }, [currentPage,catgoryfilterdata, sort, pricefilterdata,searchname,limit, brandfilterdata,discountfilterdata])


  return (
    <>
      <div className='max-w-6xl py-10 mx-auto'>
        <div className='grid grid-cols-2 border-b-1 border-neutral-100 py-5'>


          <div className='flex gap-13 items-center '>  <h3 className='text-[24px] font-medium'>New Arrivals</h3>

            <form onSubmit={inputdataa} className='border p-2 rounded'>

              <input  type="text" placeholder='search product name' name='name' className='outline-none' />
              <button  >Search</button>
            </form>

          </div>

          <div className=' flex justify-end items-center text-[15px] text-neutral-400' ><p className='flex items-center gap-30'> <span className='  flex items-center gap-4 py-2.5'> <select onChange={(e) => setsort(e.target.value)} >
            <option > Sort By </option>
            <option value={1}>Name:  A to Z </option>
            <option value={2}>Name:  Z to A</option>
            <option value={3}>Price:  Low to High </option>
            <option value={4}>Price: High to Low</option>
            <option value={5}>Discounted_Price:  Low to High </option>
            <option value={6}>Discounted_Price: High to Low</option>

          </select> </span>
            <span className='text-[20px] font-black'><HiAdjustmentsHorizontal /></span> </p>
          </div>
        </div>
        <div className='grid sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 py-4 ]'>

          <div className='sm:hidden md:block md:col-span-1 w-[250px] mx-auto shadow-xl px-6 mt-6 overflow-y-auto h-screen sticky top-7 '>



            <div onClick={() => setunderstand(!understand)} className='flex justify-between items-center py-3'> Catagory   {understand ? <TiMinus /> : <FaPlus />}
            </div>
            {understand && (<div className=' gap-3.5 text-[16px]'>


              {catgory.map((item, i) => (

                <div key={i} className='flex gap-3.5'>

                  <input type="checkbox" value={item.slug} onChange={catagoryfilter} /> <p> {item.name}</p>

                </div>

              ))}

            </div>




            )}



            <div onClick={() => setunderstandd(!understandd)} className='flex justify-between items-center py-3'>Brand   {understandd ? <TiMinus /> : <FaPlus />}
            </div>
            {understandd && (<div className=' gap-3.5 text-[16px]'>


              {brand.map((item, i) => (

                <div key={i} className='flex gap-3.5'>

                  <input type="checkbox" value={item.slug} onChange={brandfilter} /> <p> {item.name}</p>

                </div>

              ))}

            </div>




            )}



            <div onClick={() => setunderstanddd(!understanddd)} className='flex justify-between items-center py-3'> Price  {understanddd ? <TiMinus /> : <FaPlus />}
            </div>
            {understanddd && <div className=''> <div className='flex gap-3.5 py-1.5 text-[16px]'><input type="checkbox" onClick={() => setpricefilterdata({ min: 0, max: 200 })} /> <p> Rs : 0  -  200 </p></div>
              <div className='flex gap-3.5 py-1.5 text-[16px]'><input type="checkbox" onClick={() => setpricefilterdata({ min: 200, max: 5000 })} /> <p>  Rs : 200  -  5000 </p></div>
              <div className='flex gap-3.5 py-1.5 text-[16px]'><input type="checkbox" onClick={() => setpricefilterdata({ min: 5000, max: 100000 })} /> <p>  Rs : 5000  -  100000</p></div></div>}



            <div onClick={() => setunderstandddd(!understandddd)} className='flex justify-between items-center py-3'>Discount_Price  {understandddd ? <TiMinus /> : <FaPlus />}
            </div>
            {understandddd && <div className=''> <div className='flex gap-3.5 py-1.5 text-[16px]'><input type="checkbox" onClick={() => setdiscountfilterdata({ min: 1, max: 5 })} /> <p> Off : 1  -  5 %</p></div>
              <div className='flex gap-3.5 py-1.5 text-[16px]'><input type="checkbox" onClick={() => setdiscountfilterdata({ min: 6, max: 15 })} /> <p>  off : 6  -  15 %</p></div>
              <div className='flex gap-3.5 py-1.5 text-[16px]'><input type="checkbox" onClick={() => setdiscountfilterdata({ min: 16, max: 25})} /> <p>  off : 16  - 25 %</p></div></div>}



          </div>
          <div className='sm:col-span-1 md:col-span-3 '>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>

              {product.map((item, i) => (

                <Card key={i} id={item.id} slug={item.slug}  image={item.image} namee={item.name}    description={item.description}   price={item.price} />
              ))}


            </div>

            <ResponsivePagination

      current={currentPage}
      total={totalpage}
      onPageChange={setCurrentPage}
    />


          </div>

        </div>
      </div>
    </>
  )
}
