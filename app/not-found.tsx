import { Card } from '@/components/ui/card'
import Link from 'next/link'
 
export default function NotFound() {
  return (
   <div className="min-h-[calc(100vh-56px)] flex items-center justify-center">
      <div className="text-center p-6">
        <div className="text-[120px] leading-none font-extrabold text-indigo-400">404</div>
        <div className="text-3xl font-bold mt-2">Error</div>
        <p className="text-gray-600 mt-2">
          Opps!!! This page you are looking for could not be found.
        </p>
        <Link href="/" className="inline-block mt-6 bg-primary text-white px-4 py-2 rounded-md">
          Go Back To Home
        </Link>
      </div>
    </div>
  )
}