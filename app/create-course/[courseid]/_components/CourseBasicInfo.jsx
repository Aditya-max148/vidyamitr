import { Button } from '@/components/ui/button';
import Image from 'next/image';
import React, { useState } from 'react';
import { HiOutlinePuzzle } from "react-icons/hi";
import EditCourseBasicInfo from './EditCourseBasicInfo';
import { db } from "@/configs/db"; // drizzle db instance
import { CourseList } from "@/configs/schema"; // drizzle schema
import { eq } from 'drizzle-orm';
import Link from 'next/link';

function CourseBasicInfo({ course, refreshData, edit = true }) {
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    const onFileSelected = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setUploading(true);
        const cloudName = "dfrzsvksz"; // Replace with your Cloudinary cloud name
        const uploadPreset = "vidyamitra"; // Replace with your Cloudinary upload preset

        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);

        try {
            // Step 1: Upload the image to Cloudinary
            const response = await fetch(
                `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                {
                    method: 'POST',
                    body: formData,
                }
            );

            if (!response.ok) {
                throw new Error('Cloudinary upload failed.');
            }

            const data = await response.json();
            const downloadURL = data.secure_url;

            // Step 2: Save the image URL in the Neon DB using Drizzle
            await db.update(CourseList)
                .set({ courseImage: downloadURL })
                .where(eq(CourseList.courseId, course.courseId));

            // Step 3: Update the UI with the new image URL
            setSelectedFile(downloadURL);

            // Step 4: Refresh parent data
            refreshData(true);

        } catch (err) {
            console.error("Upload error:", err);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className='p-10 border rounded-xl shadow-sm mt-5'>
            {/* ... (rest of your JSX remains the same) */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                {/* Left: Course Info */}
                <div>
                    <h2 className='font-bold text-3xl'>
                        {course?.courseOutput?.course_name || course?.name}
                        {edit && <EditCourseBasicInfo
                            course={course}
                            refreshData={() => refreshData(true)}
                        />
                        }</h2>
                    <p className='text-sm text-gray-400 mt-3'>
                        {course?.courseOutput?.description}
                    </p>
                    <h2 className='font-bold mt-2 flex gap-2 items-center text-purple-900'>
                        <HiOutlinePuzzle /> {course?.category}
                    </h2>
                    {!edit&&<Link href={'/course/'+course?.courseId+'/start'}>
                        <Button className='w-full mt-5 bg-purple-600 hover:bg-purple-500 cursor-pointer'>
                            Start
                        </Button>
                    </Link>}
                </div>

                {/* Right: Course Image */}
                <div>
                    <label htmlFor='upload-image'>
                        <Image
                            src={selectedFile || course?.courseImage || '/placeholder.png'}
                            alt='Course Image'
                            height={250}
                            width={250}
                            className='w-full rounded-xl h-[300px] object-cover cursor-pointer'
                        />
                    </label>
                    {edit && <input
                        type="file"
                        id='upload-image'
                        className='opacity-0'
                        onChange={onFileSelected}
                        disabled={uploading}
                    />}
                    {uploading && (
                        <p className="text-sm text-gray-500 mt-2">Uploading...</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CourseBasicInfo;