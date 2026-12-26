'use client'

import { FiChevronDown } from 'react-icons/fi'

const PosterFilters = ({
  category,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="font-bebas text-2xl text-green">
        FILTER BY CATEGORY
      </h2>

      <div className="relative">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="h-11 min-w-44 appearance-none border border-green/20 bg-[#faf9f6] px-4 pr-10 text-sm text-green outline-none focus:border-green"
        >
          <option value="All">All Categories</option>

          {category.map((cate) => (
            <option key={cate.id} value={cate.name}>
              {cate.name}
            </option>
          ))}
        </select>

        <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-green" />
      </div>
    </div>
  )
}

export default PosterFilters
