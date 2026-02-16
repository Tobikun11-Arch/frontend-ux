import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div className='h-screen flex flex-col justify-center items-center '>
      <h2>Not Found</h2>
      <p>Could not find requested resource</p>
      <Link href="/" className="border bg-orange-500 py-2 px-4 text-white font-semibold">Return Home</Link>
    </div>
  )
}