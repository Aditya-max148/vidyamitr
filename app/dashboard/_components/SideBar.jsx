"use client";  // 👈 must be the first line
import { Progress } from "@/components/ui/progress"
import Image from 'next/image'
import React, { useContext } from 'react'
import { IoHomeOutline, IoShieldCheckmark } from "react-icons/io5";
import { HiOutlineSquare3Stack3D, HiOutlinePower } from "react-icons/hi2";
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { UserCourseListContext } from "@/app/_context/UserCourseListContext";

function SideBar() {
  const { userCourseList, setUserCourseList } = useContext(UserCourseListContext)
  const path = usePathname();

  const Menu = [
    {
      id: 1,
      name: "Home",
      icon: <IoHomeOutline />,
      path: "/dashboard",
    },
    {
      id: 2,
      name: "Explore",
      icon: <HiOutlineSquare3Stack3D />,
      path: "/dashboard/explore",
    },
    {
      id: 3,
      name: "Logout",
      icon: <HiOutlinePower />,
      path: "/sign-in",
    }
  ];

  return (
    <div className='fixed h-full md:w-64 p-5 shadow-md'>
      <Image src={'/logo.svg'} alt='image' width={160} height={100} />
      <hr className='my-5' />

      <ul className="space-y-4">
        {Menu.map((item, index) => (
          <Link key={item.id} href={item.path}>
            <div

              className={`flex items-center gap-2 text-gray-600 p-3 cursor-pointer rounded-lg 
              hover:bg-gray-100 hover:text-black mb-3
              ${item.path == path && "bg-gray-200 text-black font-semibold"}`}
            >
              <div className='text-2xl'>{item.icon}</div>
              <h2>{item.name}</h2>
            </div>
          </Link>
        ))}
      </ul>

      {/* ✅ Show progress only when on Home */}
      {path === "/dashboard" && (
        <div className="absolute bottom-10 w-[80%] ">
          <Progress value={(userCourseList?.length / 5) * 100} className="[&>div]:bg-purple-700" />
          <h2 className="text-sm my-2">
            {userCourseList?.length} Out of 5 Course Created
          </h2>
          <h2 className="text-xs text-gray-500">
            Upgrade your plan for unlimited course generation
          </h2>
        </div>
      )}

    </div>

  )
}

export default SideBar;
