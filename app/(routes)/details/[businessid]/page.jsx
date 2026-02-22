"use client";

import React, { useEffect, useState, use } from "react";
import { useSession, signIn } from "next-auth/react";
import GlobalApi from "@/app/_services/GlobalApi";
import BusinessInfo from "../_components/BusinessInfo";



export default function BusinessDetail({ params }) {

  
  const resolvedParams = use(params);
  const businessid = resolvedParams?.businessid;

  const { status } = useSession();
  const [business, setBusiness] = useState(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      signIn("descope");
    }
  }, [status]);

  // Fetch business after authentication
  useEffect(() => {
    if (status === "authenticated" && businessid) {
      getBusinessById();
    }
  }, [status, businessid]);

  const getBusinessById = async () => {
    try {
      const resp = await GlobalApi.getBusinessById(businessid);
      setBusiness(resp?.businessList);
    } catch (error) {
      console.error("Error fetching business:", error);
    }
  };

  if (status === "loading") {
    return <p className="mt-24 text-center">Loading...</p>;
  }

  if (status !== "authenticated") {
    return null;
  }

  return (
    <div className="mt-24 py-8 md:py-20 px-10 md:px-36">
      {business && <BusinessInfo business={business} />}
    </div>
  );
}
