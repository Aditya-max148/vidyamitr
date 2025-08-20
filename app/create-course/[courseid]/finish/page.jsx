"use client"
import { db } from '@/configs/db';
import { CourseList } from '@/configs/schema';
import { useUser } from '@clerk/nextjs';
import { and, eq } from 'drizzle-orm';
import { useRouter } from 'next/navigation';
import React, { use, useEffect, useState } from 'react'
import CourseBasicInfo from '../_components/CourseBasicInfo';
import { MdContentCopy } from "react-icons/md";

function FinishScreen({params}) {
    const { courseid } = use(params);
      const { user } = useUser();
      const [course, setCourse] = useState([]); 
      const router = useRouter()
      useEffect(() => {
        params && GetCourse();
      }, [params, user])
    
      const GetCourse = async () => {
        const result = await db.select().from(CourseList)
          .where(and(
            eq(CourseList.courseId, courseid),
            eq(CourseList?.createdBy, user?.primaryEmailAddress?.emailAddress)))
        setCourse(result[0]);
        
      }
  return (
    <div className='px-10 md:px-20 lg:px-44 my-7'> 
        <h2 className='text-center font-bold text-2xl my-3 text-purple-700'>Congrats! 🎉 Your Course Is Ready</h2>
        
        <CourseBasicInfo course={course} refreshData={()=>console.log()}/>
            <h2 className='mt-3 font-bold'>Course URL:</h2>
            <h2 className='text-center text-gray-400 border p-2 rounded-md flex gap-5 items-center'>{process.env.NEXT_PUBLIC_HOST_NAME}/course/view/{course?.courseId}<MdContentCopy className='cursor-pointer h-5 w-5' onClick={async()=>await navigator.clipboard.writeText(process.env.NEXT_PUBLIC_HOST_NAME+"/course/view/"+course?.courseId)}/></h2>
    </div>
  )
}

export default FinishScreen