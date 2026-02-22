// app/components/Header.jsx

'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { signIn, signOut } from 'next-auth/react';
import { useSession } from 'next-auth/react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

function Header() {
  const { data } = useSession();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    console.log(data);

    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [data]);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 p-5 flex justify-between items-center transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md shadow-md'
          : 'bg-white shadow-sm'
      }`}
    >
      {/* Logo and Navigation */}
      <div className="flex items-center gap-8">
        <Image
          src="/logoipsum-370.svg"
          alt="Logo"
          width={45}
          height={45}
          className="h-auto w-auto"
        />
        <div className="md:flex hidden items-center gap-6">
          <h2 className="hover:scale-105 hover:text-purple-700 cursor-pointer transition-transform duration-200">
            Home
          </h2>
          <h2 className="hover:scale-105 hover:text-purple-700 cursor-pointer transition-transform duration-200">
            Services
          </h2>
          <h2 className="hover:scale-105 hover:text-purple-700 cursor-pointer transition-transform duration-200">
            About Us
          </h2>
        </div>
      </div>

      {/* Auth Section */}
      <div>
        {data?.user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Image
                src={data.user.image || '/default-profile.png'}
                alt="Profile"
                width={35}
                height={35}
                className="rounded-full cursor-pointer"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>My Booking</DropdownMenuItem>
              <DropdownMenuItem onClick={() => signOut()}>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button onClick={() => signIn('descope')} className="cursor-pointer">
            Login / Sign Up
          </Button>
        )}
      </div>
    </div>
  );
}

export default Header;