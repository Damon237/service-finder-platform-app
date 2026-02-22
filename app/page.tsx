"use client";

import { Button } from "@/components/ui/button";
import Hero from "./_components/Hero";
import CategoryList from "./_components/CategoryList";
import BusinessList from "./_components/BusinessList";
import GlobalApi from "./_services/GlobalApi";
import { useEffect, useState } from "react";

export default function Home() {
  const [categoryList, setCategoryList] = useState([]);
  const [businessList, setBusinessList] = useState([]);

  const getCategory = () => {
    GlobalApi.getCategory()
      .then((res) => {
        // Hygraph wraps data under 'data', but we add fallbacks for safety
        const categories = res.data?.categories || res.categories || [];
        setCategoryList(categories);
      })
      .catch((error) => {
        console.error("Failed to fetch categories:", error);
      });
  };

  const getAllBusinessList = () => {
    GlobalApi.getAllBusinessList()
      .then((res) => {
        // Log business list (Hygraph uses 'businessLists', not 'businesses')
        const businesses = res.data?.businessLists || res.businessLists || [];
        setBusinessList(businesses);
      })
      .catch((error) => {
        console.error("Failed to fetch business list:", error);
      });
  };

  useEffect(() => {
    getCategory();
    getAllBusinessList();
  }, []);

  return (
    <div>
      <Hero />
      <CategoryList categoryList={categoryList} />
      <BusinessList businessList={businessList} 
      title={'Popular Businesses'}/>
    </div>
  );
}