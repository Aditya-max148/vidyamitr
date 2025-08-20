 import { SignUp } from '@clerk/nextjs'
import Image from 'next/image'

export default function Page() {
  return (<section className="bg-white lg:grid lg:h-screen lg:place-content-center dark:bg-gray-900">
  <div
    className="mx-auto w-screen max-w-screen-xl px-4 py-16 sm:px-6 sm:py-24 md:grid md:grid-cols-2 md:items-center md:gap-4 lg:px-8 lg:py-32"
  >
     <SignUp />
     {/**/}
     <Image className="mx-auto hidden max-w-md text-gray-900 md:block dark:text-white" src={'/logo.svg'} alt='image' width={500} height={500}/>
  </div>
</section>
)
}