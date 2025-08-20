"use client"
import { db } from '@/configs/db'
import { Chapters, CourseList } from '@/configs/schema'
import { and, eq } from 'drizzle-orm'
import React, { use, useEffect, useState } from 'react'
import ChapterListCard from './_components/ChapterListCard'
import ChapterContent from './_components/ChapterContent'

function CourseStart({ params }) {
    const { courseid } = use(params);
    const [course, setCourse] = useState()
    const [selectedChapter, setSelectedChapter] = useState()
    const [chapterContent, setChapterContent] = useState()

    useEffect(() => {
        params && GetCourse();
    }, [params])

    const GetCourse = async () => {
        const result = await db.select().from(CourseList)
            .where(eq(CourseList.courseId, courseid))

        setCourse(result[0])
        GetSelectedChapterContent(0)
    }

    const GetSelectedChapterContent = async (chapterId) => {
        const result = await db.select().from(Chapters)
            .where(and(eq(Chapters.chapterId, chapterId),
                eq(Chapters.courseId, course?.courseId)))
        setChapterContent(result[0])
    }
    return (
        <div>
            {/* Chapter list side bar */}
            <div className='fixed md:w-64 hidden md:block h-screen  bg-gray-50 border-r shadow-sm'>
                <h2 className='font-medium text-lg bg-purple-500 pl-3 pt-4 text-white'>
                    {course?.courseOutput?.course?.course_name}
                </h2>

                {/* make the chapter list scrollable */}
                <div className="h-[calc(100vh-64px)] overflow-y-auto">
                    {course?.courseOutput?.chapters.map((chapter, index) => (
                        <div
                            key={index}
                            className={`cursor-pointer hover:bg-pink-50 
            ${selectedChapter?.chapter_name === chapter?.chapter_name && 'bg-green-100'}
          `}
                            onClick={() => {
                                setSelectedChapter(chapter);
                                GetSelectedChapterContent(index);
                            }}
                        >
                            <ChapterListCard chapter={chapter} index={index} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Content div */}
            <div className='md:ml-64'>
                
                <ChapterContent chapter={selectedChapter} content={chapterContent} />
            </div>
        </div>

    )
}

export default CourseStart