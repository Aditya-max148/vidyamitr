"use client"
import { db } from '@/configs/db'
import { CourseList } from '@/configs/schema'
import React, { useEffect, useState } from 'react'
import CourseCard from '../_components/CourseCard'
import { Button } from '@/components/ui/button'

function Explore() {
  const [courseList, setCourseList] = useState([])
  const [pageIndex,setPageIndex]=useState(0)
  useEffect(() => {
    GetAllCourse();
  },[pageIndex])

  const GetAllCourse = async () => {
    const result = await db.select().from(CourseList)
      .limit(12).offset(pageIndex*12)
    setCourseList(result)
    
  }
  return (
    <div>
      <h2 className='font-bold text-3xl'>Explore More Projects</h2>
      <p>Expolore More Projects Build With VidyaMitra AI By Other Users</p>

      <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5'>
        {courseList?.map((course,index)=>(
          <div key={index} >
            <CourseCard course={course} displayUser={true}/>

          </div>
        ))}
      </div>
      <div className='flex justify-between mt-5'>
       {pageIndex!=0&& <Button onClick={()=>setPageIndex(pageIndex-1)}  className={` bg-purple-600 hover:bg-purple-500 cursor-pointer`}>Previous Page</Button>}
        <Button onClick={()=>setPageIndex(pageIndex+1)} className={` bg-purple-600 hover:bg-purple-500 cursor-pointer`}>Next Page</Button>
      </div>
    </div>
  )
}

export default Explore