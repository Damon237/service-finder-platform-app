// app/components/Hero.jsx

import React from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <div className="flex items-center gap-3 flex-col justify-center pt-10 pb-7 w-full mt-[90px]">
      <h2 className="font-bold text-[46px] text-center">
        Find Trusted Home
        <span className="text-purple-700"> Service/Repair</span>
        <br /> Near You
      </h2>
      <h2 className="text-xl text-gray-400">Explore Best Home Service & Repair Near You</h2>
      <div className="mt-4 flex gap-4 items-center">
        <Input
          placeholder="Search for services..."
          className="rounded-full md:w-[500px] h-12"
        />
        <Button className="rounded-full bg-purple-700 cursor-pointer hover:bg-purple-900 hover:scale-105 w-12 h-12 flex items-center justify-center">
          <Search />
        </Button>
      </div>
    </div>
  );
}