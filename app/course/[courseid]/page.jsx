"use client"

import ChapterList from '@/app/create-course/[courseid]/_components/ChapterList';
import CourseBasicInfo from '@/app/create-course/[courseid]/_components/CourseBasicInfo';
import CourseDetail from '@/app/create-course/[courseid]/_components/CourseDetail';
import { db } from '@/configs/db';
import { CourseList } from '@/configs/schema';
import { useUser } from '@clerk/nextjs';
import { eq } from 'drizzle-orm';
import React, { use, useEffect, useState } from 'react'
import Loder from '@/app/create-course/_components/Loder';   // ✅ import your loader
import Header from '@/app/dashboard/_components/Header';

function Course({ params }) {
    const { courseid } = use(params);   // ✅ no need for `use(params)`
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);   // ✅ loader state

    useEffect(() => {
        if (courseid) GetCourse();
    }, [courseid]);

    const GetCourse = async () => {
        setLoading(true);
        try {
            const result = await db
                .select()
                .from(CourseList)
                .where(eq(CourseList.courseId, courseid));

            setCourse(result[0]);
        } catch (error) {
            console.error("Error fetching course:", error);
        } finally {
            setLoading(false);   // ✅ hide loader
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <Loder loading={true} />
            </div>
        );
    }

    return (
        <div>
            <Header />
            <div className='px-10 p-10 md:px-20 lg:px-44'>
                <CourseBasicInfo course={course} edit={false} />
                <CourseDetail course={course} />
                <ChapterList course={course} edit={false} />
            </div>
        </div>
    )
}

export default Course;
