'use client';
import React, { use, useEffect, useState } from 'react';
import GlobalApi from '@/app/_services/GlobalApi';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function CategorySideBar() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryList, setCategoryList] = useState([]);
  const params=usePathname();
  params.split('/')[2];
  const getCategory = () => {
    GlobalApi.getCategory()
      .then((res) => {
        const categories = res.data?.categories || res.categories || [];
        setCategoryList(categories);
      })
      .catch((error) => {
        console.error("Failed to fetch categories:", error);
      });
  };

  useEffect(() => {
    getCategory();
  }, []);

  useEffect(() => {
    params&&setSelectedCategory(params.split('/')[2]);
  },[params]);

  return (
    <div className="mt-25"> {/* Adjust this margin if your header height differs */}
      <h2 className="font-bold mb-3 text-lg pl-5 text-purple-700">
        Categories
      </h2>
      <div className="pl-5">
        {categoryList.map((category, index) => (
          <Link href={'/search/' + category.name}
            key={index}
            className={`flex gap-2 border rounded-lg mb-3 
            mr-10 cursor-pointer
             p-2 items-center hover:bg-purple-100
              hover:shadow-md hover:text-purple-700
               hover:border-purple-700 hover:scale-105
               ${selectedCategory==category.name&&'border-purple-700 text-purple-700 bg-purple-50 shadow-md'}`}
          >
            <Image
              src={category.icon.url}
              alt="icon"
              width={30}
              height={30}
            />
            <h2>{category.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CategorySideBar;