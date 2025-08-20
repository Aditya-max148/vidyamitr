"use client";

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Loder from '../create-course/_components/Loder';

function Header() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleGetStarted = () => {
    setLoading(true);
    router.push('/dashboard');
  };

  return (
    <div className='flex justify-between p-5 shadow-sm'>
      <Image src={'/logo.svg'} alt='image' width={150} height={100} />
      <Button 
        onClick={handleGetStarted}
        className="bg-purple-700 hover:bg-purple-600 text-white cursor-pointer"
        disabled={loading} // Optional: Disable the button while loading
      >
        Get Started
      </Button>
      {/* Conditionally render the LoadingDialog */}
      <Loder loading={loading} />
    </div>
  );
}

export default Header;