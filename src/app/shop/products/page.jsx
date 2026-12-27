import PosterContent from '@/components/poster/PosterContent'
import React, { Suspense } from 'react'

const Page = () => {
  return (
    <Suspense fallback={<div className="p-10">Loading products...</div>}>
      <PosterContent />
    </Suspense>
  )
}

export default Page