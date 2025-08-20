import React from 'react'
import { HiOutlineClock, HiOutlineCheckCircle } from "react-icons/hi2";
import EditChapters from './EditChapters';
import Loder from '@/app/create-course/_components/Loder'; // ✅ import loader

function ChapterList({ course, refreshData, edit = true, loading }) {
    if (loading) {
        return (
            <div className="flex justify-center items-center h-40">
                <Loder loading={true} />
            </div>
        );
    }

    return (
        <div className='mt-3'>
            <h2 className='font-bold text-xl'>Chapters</h2>
            <div className='mt-2'>
                {course?.courseOutput?.chapters?.map((chapter, index) => (
                    <div
                        key={index}
                        className='border p-5 rounded-lg mb-2 flex items-center justify-between'
                    >
                        <div className='flex gap-5 items-center'>
                            <h2 className='bg-purple-600 flex-none h-10 w-10 text-white rounded-full text-center p-2'>
                                {index + 1}
                            </h2>
                            <div>
                                <h2 className='font-bold text-lg'>
                                    {chapter?.chapter_name}
                                    {edit && (
                                        <EditChapters
                                            course={course}
                                            index={index}
                                            refreshData={refreshData}
                                        />
                                    )}
                                </h2>
                                <p className='text-sm text-gray-500'>
                                    {chapter?.about}
                                </p>
                                <p className='flex gap-2 text-purple-600 items-center'>
                                    <HiOutlineClock />
                                    {chapter?.duration}
                                </p>
                            </div>
                        </div>
                        <HiOutlineCheckCircle className='text-4xl text-gray-300 flex-none' />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ChapterList
