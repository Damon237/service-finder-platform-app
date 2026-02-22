import Image from 'next/image';
import React from 'react';
import Link from 'next/link';

export default function CategoryList({ categoryList }) {
  // if (!categoryList || categoryList.length === 0) {
  //   return <div>No categories available</div>;
  // }

  return (
    <div className="mx-4 pt-4 md:mx-22 lg:mx-52 grid md:grid-cols-4 lg:grid-cols-6 gap-4">
      {categoryList.length > 0 ? categoryList.map((category, index) => (
        <Link href={'/search/' + category.name} key={index} className={`flex flex-col items-center p-5 b-1 cursor-pointer rounded-xl hover:scale-110 transition-shadow bg-purple-50`}>
          {category.icon?.url ? (
            <Image
              src={category.icon.url}
              alt={category.name || 'Category icon'}
              width={35}
              height={35}
              className="h-auto w-auto"
            />
          ) : (
            <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center">
              
            </div>
          )}
          <h3 className="mt-2 text-sm font-medium text-purple-500">{category.name}</h3>
        </Link>
      ))
    
    :
    [1,2,3,4,5,6].map((item,index)=>(
        <div key={index} 
        className='w-full h-[100px] bg-slate-200 rounded-lg animate-pulse'>
        </div>
    ))}
    </div>
  );
}