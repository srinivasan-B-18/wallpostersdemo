
import { Suspense } from 'react'
import PosterInfo from '@/components/poster/PosterInfo'

const PosterPageContent = async ({ params }) => {
  const { id } = await params

  return <PosterInfo id={id} />
}

const Page = ({ params }) => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center bg-[#faf9f6]">
          <p className="font-bebas text-3xl tracking-wider text-green">
            LOADING POSTER...
          </p>
        </div>
      }
    >
      <PosterPageContent params={params} />
    </Suspense>
  )
}

export default Page
