"use client"
import { Button } from '@/components/ui/button';
import { icons } from 'lucide-react'
import React, { useContext, useEffect, useState } from 'react'
import { HiClipboardDocumentCheck, HiLightBulb, HiMiniSquares2X2 } from "react-icons/hi2";
import SelectCategory from './_components/SelectCategory';
import TopicDescription from './_components/TopicDescription';
import SelectOption from './_components/SelectOption';
import { UserInputContext } from '../_context/UserInputContext';
import { generateChapterContent_AI, generateCourseLayout_AI } from '@/configs/AiModel';
import LoadingDialog from './_components/LoadingDialog';
import { db } from '@/configs/db';
import { CourseList } from '@/configs/schema';
import { useUser } from '@clerk/nextjs';
import { v4 as uuidv4 } from "uuid";
import { useRouter } from 'next/navigation';


function CreateCourse() {
    const { userCourseInput, setUserCourseInput } = useContext(UserInputContext)
    const StepperOptions = [
        {
            id: 1,
            name: 'Category',
            icon: <HiMiniSquares2X2 />
        },
        {
            id: 2,
            name: 'Topic & Desc',
            icon: <HiLightBulb />
        },
        {
            id: 3,
            name: 'Options',
            icon: <HiClipboardDocumentCheck />
        }
    ]

    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
         
    }, [userCourseInput])

    const [loading, setLoading] = useState(false);
    const { user } = useUser();
    const router = useRouter()
    /*Used to check next button enable or disable status */
    const checkStatus = () => {
        if (userCourseInput?.length == 0) {
            return true;
        }
        if (activeIndex == 0 && (userCourseInput?.category?.length == 0 || userCourseInput?.category == undefined)) {
            return true;
        }
        if (activeIndex == 1 && (userCourseInput?.topic?.length == 0 || userCourseInput?.topic == undefined)) {
            return true;
        }
        else if (activeIndex == 2 && (userCourseInput?.level == undefined || userCourseInput?.duration == undefined || userCourseInput?.displayVideo == undefined || userCourseInput?.noOfChapter == undefined)) {
            return true
        }
        return false;
    }

    const GenerateCourseLayout = async () => {
        setLoading(true);
        try {
            const PROMPT = `
     Generate a course tutorial with these fields:
      - course_name: ${userCourseInput?.topic} 
      - description (short, engaging)
      - category: ${userCourseInput?.category}
      - topic: ${userCourseInput?.topic}
      - level: ${userCourseInput?.level}
      - duration: ${userCourseInput?.duration}
      - noOfChapters: ${userCourseInput?.noOfChapter}
      - chapters (array of objects with: chapter_name, about, duration)

      Output only valid JSON. No markdown, no explanations.
      Rules:
- Output ONLY valid JSON
- No explanations, no markdown, no extra text
- Ensure JSON is properly closed with } and ]
    `;

            const result = await generateChapterContent_AI.sendMessage(PROMPT);
            let rawResponse = result?.response?.text();
       
            // 🔹 Clean JSON: remove markdown wrappers & fix trailing commas
            let cleanedResponse = rawResponse
                .replace(/```json|```/g, "") // strip markdown fences
                .replace(/,\s*}/g, "}")     // remove trailing commas in objects
                .replace(/,\s*]/g, "]");    // remove trailing commas in arrays

            let courseLayout;
            try {
                courseLayout = JSON.parse(cleanedResponse);
            } catch (err) {
                console.error("❌ JSON parse failed. Cleaned Response:", cleanedResponse);
                throw err;
            }
 
            setLoading(false);
            SaveCourseLayoutInDb(courseLayout);

        } catch (error) {
            console.error("Error generating course layout:", error);
            setLoading(false);
        }
    };

    const SaveCourseLayoutInDb = async (courseLayout) => {
        var id = uuidv4();
        setLoading(true)
        const result = await db.insert(CourseList).values({
            courseId: id,
            name: userCourseInput?.topic,
            level: userCourseInput?.level,
            category: userCourseInput?.category,
            courseOutput: courseLayout,
            createdBy: user?.primaryEmailAddress?.emailAddress,
            userName: user?.fullName,
            UserProfileImage: user?.imageUrl
        }).returning()
 
        setLoading(false)
        router.replace('/create-course/' + id)

    }
    return (
        <div>
            {/*Stepper */}
            <div className='flex flex-col justify-center items-center mt-10'>
                <h2 className='text-4xl text-purple-500 font-medium'>Create Course</h2>
                <div className='flex mt-10'>
                    {StepperOptions.map((item, index) => (
                        <div key={index} className='flex items-center'>
                            <div className='flex flex-col items-center w-[50px] md:w-[100px]'>
                                <div className={`bg-gray-200 p-3 rounded-full text-white ${activeIndex >= index && 'bg-purple-700 hover:bg-purple-600 cursor-pointer'}`}>
                                    {item.icon}
                                </div>
                                <h2 className='hidden md:block md:text-sm font-medium'>{item.name}</h2>
                            </div>
                            {index != StepperOptions?.length - 1 && <div className={`h-1 w-[50px] md:w-[100px] rounded-full lg:w-[170px] bg-gray-300 ${activeIndex - 1 >= index && 'bg-purple-500'}`}></div>}
                        </div>
                    ))}
                </div>
            </div>
            <div className='px-10 md:px-20 lg:px-44 mt-10'>
                {/*Component */}
                {activeIndex == 0 ? <SelectCategory /> : activeIndex == 1 ? <TopicDescription /> : <SelectOption />}
                {/*Next previous button */}
                <div className='flex justify-between mt-10'>
                    <Button className={`bg-purple-700 hover:bg-purple-600 cursor-pointer`} disabled={activeIndex == 0} onClick={() => setActiveIndex(activeIndex - 1)}>Previous</Button>

                    {activeIndex < 2 && <Button disabled={checkStatus()} className={`bg-purple-700 hover:bg-purple-600 cursor-pointer`} onClick={() => setActiveIndex(activeIndex + 1)}>Next</Button>}

                    {activeIndex == 2 && <Button disabled={checkStatus()} className={`bg-purple-700 hover:bg-purple-600 cursor-pointer`} onClick={() => GenerateCourseLayout()}>Generate Course Layout</Button>}
                </div>
            </div>
            <LoadingDialog loading={loading} />
        </div>
    )
}

export default CreateCourse