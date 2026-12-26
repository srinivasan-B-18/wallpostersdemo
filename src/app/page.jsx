import AllCategories from '@/components/collections/AllCategories'
import Banner from '@/components/home/Banner'
import TrendingPosters from '@/components/home/TrendingPosters'
import React from 'react'

const page = () => {
  return (
    <div>
      <Banner/>
      <AllCategories/>
      <TrendingPosters/>
    </div>
  )
}

export default page