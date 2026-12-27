'use client'

import React from 'react'
import { FiSearch } from 'react-icons/fi'

const PosterFilters = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  search,
  setSearch,
}) => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="flex items-center gap-2 border px-4">
        <FiSearch className="text-gray-400" />

        <input
          type="text"
          placeholder="Search posters..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent py-3 text-sm outline-none"
        />
      </div>

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="border border-gray-300 bg-white px-5 py-3 text-sm capitalize tracking-wider outline-none"
      >
        <option value="all">All Categories</option>

        {categories?.map((cate) => (
          <option key={cate.id} value={cate.slug}>
            {cate.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default PosterFilters