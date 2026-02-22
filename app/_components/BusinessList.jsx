import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'
import Link from 'next/link'

function BusinessList({ businessList,title }) {
  return (
    <div className='mt-5 flex flex-col items-center'>
      <h1 className='font-bold text-[30px] text-purple-700'>{title}</h1>
      <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-5'>
        {businessList.length > 0 ? businessList.map((business,index)=>(
            <Link href={'details/'+business.id}
            key={index} className='shadow-md hover:shadow-lg hover:shadow-purple-700 rounded-lg cursor-pointer hover:scale-105 transistion-all ease-in-out '>
                <Image src={business.images[0].url} 
                alt={business.name} width={500} height={200}
                className='h-[150px] md:h-[200px] object-cover rounded-lg' />
                <div className='flex flex-col items-baseline p-3 gap-1'>
                    <h2 className='p-1 bg-purple-200 text-purple-700 rounded-full px-2 text-[15px] font-bold '>{business.category.name}</h2>
                    <h2 className='font-bold text-lg'>{business.name}</h2>
                    <h2 className='text-purple-700'>{business.contactPerson}</h2>
                    <h2 className='font-semibold hidden'>+{business.phone}</h2>
                    <h2 className='text-gray-500 text-sm'>{business.address}</h2>

                    <Button className='bg-purple-600 rounded-full hover:bg-purple-700 text-white mt-3 cursor-pointer w-full'>Book Now</Button>
                </div>

            </Link>
        ))
    :
    [1,2,3,4,5,6,7,8].map((item,index)=>(
        <div key={index} 
        className='w-full h-[300px] bg-slate-200 rounded-lg animate-pulse'>
        </div>
    ))
    }
        </div>
    </div>
  )
}   

export default BusinessList
