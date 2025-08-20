import Image from 'next/image'
import React from 'react'
import { SlBookOpen } from "react-icons/sl";
import { FaEllipsisVertical } from "react-icons/fa6";
import DropDownOption from './DropDownOption';
import { db } from '@/configs/db';
import { CourseList } from '@/configs/schema';
import { eq } from 'drizzle-orm';
import Link from 'next/link';


function CourseCard({ course, refreshData ,displayUser=false}) {
    const handleOnDelete = async () => {
        const resp = await db.delete(CourseList)
            .where(eq(CourseList.id, course?.id))
            .returning({ id: CourseList?.id })

        if (resp) {
            refreshData()
        }
    }
    return (
        <div className='shadow-sm rounded-lg border p-2   cursor-pointer hover:border-black'>
            <Link href={'/course/' + course?.courseId}>
                <Image src={course?.courseImage || "/placeholder.png"}  alt='image' width={300} height={200} className='w-full h-[200px] object-cover rounded-lg' />
            </Link>
            <div className='p-2'>
                <h2 className='font-medium text-lg flex justify-between items-center'>{course?.courseOutput?.course?.course_name} 
                    {!displayUser&&<DropDownOption handleOnDelete={() => handleOnDelete()}><FaEllipsisVertical /></DropDownOption>}</h2>

                <p className='texr-sm text-gray-400 my-1'>{course?.category}</p>

                <div className='font-medium  flex items-center justify-between'>
                    <h2 className='flex gap-2 items-center p-1 bg-purple-50 text-purple-600 text-sm rounded-sm'><SlBookOpen />{course?.courseOutput?.noOfChapters} Chapters</h2>
                    <h2 className='text-sm  p-1 bg-purple-50 text-purple-600 rounded-sm'>{course?.level}</h2>
                </div>
                {displayUser&&<div className='flex gap-2 items-center mt-2'>
                    <Image src={course?.UserProfileImage} alt='image' width={35} height={35} className='rounded-full'/>
                    <h2 className='text-sm'>{course?.userName}</h2>
                </div>}
            </div>
        </div>
    )
}

export default CourseCard