'use client';
import React, { useEffect, useState } from 'react';
import GlobalApi from '@/app/_services/GlobalApi';
import BusinessList from '@/app/_components/BusinessList';

function BusinessByCategory({ params }) {
  // ✅ Fix 1: Use consistent state variable name
  const [businessList, setBusinessList] = useState([]); // was "businessLists" → now "businessList"

  const { category } = React.use(params);

  const getBusinessByCategory = async () => {
    try {
      const resp = await GlobalApi.getBusinessByCategory(category);
      // ✅ Fix 2: Access correct response path (Hygraph uses .data)
      setBusinessList(resp?.data?.businessLists || []);
    } catch (error) {
      console.error('Error fetching businesses:', error);
    }
  };

  useEffect(() => {
    if (category) {
      console.log('Category:', category);
      getBusinessByCategory();
    }
  }, [category]);

  // ✅ Fix 3: Remove recursive self-rendering
  return (
    <div className="mt-15 p-6 font-semibold">
      <BusinessList title={category}
      businessList={businessList} />
      {/* You cannot render <BusinessByCategory /> inside itself — removed */}
    </div>
  );
}

export default BusinessByCategory;