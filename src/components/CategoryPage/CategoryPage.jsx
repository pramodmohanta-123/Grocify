import React from 'react'
import Productlist from "../ProductList/ProductList"
import Cards from '../Cards/Cards'
import Banner from '../Banner/Banner'
import Category from '../Category/Category'

const CategoryPage = ({ title, BgImage, categories = [] }) => {
  const filteredItems = categories.includes("All")
    ? Productlist
    : Productlist.filter((item) => categories.includes(item.category))

  const renderProduct = filteredItems.map((product) => {
    return (
      <Cards
        key={product.id}
        image={product.image}
        name={product.name}
        price={product.price}
      />
    )
  })

  return (
    <div>
      <Banner title={title} BgImage={BgImage}/>
      <div className='flex max-w-[1400px] mx-auto px-10 py-20 gap-9 grid md:grid-cols-4 grid-cols-1'>
        {renderProduct}
      </div>
    </div>
  )
}

export default CategoryPage
