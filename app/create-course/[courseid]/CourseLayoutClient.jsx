"use client";

import { db } from '@/configs/db';
import { Chapters, CourseList } from '@/configs/schema';
import { useUser } from '@clerk/nextjs';
import { eq, and } from "drizzle-orm";
import React, { useEffect, useState } from 'react';
import CourseBasicInfo from './_components/CourseBasicInfo';
import CourseDetail from './_components/CourseDetail';
import ChapterList from './_components/ChapterList';
import { Button } from '@/components/ui/button';
import { generateChapterContent_AI } from '@/configs/AiModel';
import LoadingDialog from '../_components/LoadingDialog';
import service from '@/configs/service';
import { useRouter } from 'next/navigation';

function CourseLayoutClient({ courseid }) {
  const { user } = useUser();
  const [course, setCourse] = useState({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (courseid && user) {
      GetCourse();
    }
  }, [courseid, user]);

  const GetCourse = async () => {
    const result = await db
      .select()
      .from(CourseList)
      .where(
        and(
          eq(CourseList.courseId, courseid),
          eq(CourseList.createdBy, user?.primaryEmailAddress?.emailAddress)
        )
      );
    setCourse(result[0] || {});
     
  };

  // ✅ Helper: Safely parse AI JSON
  function safeJSONParse(raw) {
    if (!raw) return null;

    // remove markdown fences
    let clean = raw.replace(/```json|```/g, "").trim();

    try {
      return JSON.parse(clean);
    } catch (err) {
      console.error("JSON parse failed:", err.message);

      // try fixing trailing commas
      try {
        clean = clean.replace(/,\s*}/g, "}").replace(/,\s*]/g, "]");
        return JSON.parse(clean);
      } catch {
        console.error("❌ Still invalid JSON after cleaning");
        return null;
      }
    }
  }

  const GenerateChapterContent = async () => {
    setLoading(true);
    try {
      const chapters = course?.courseOutput?.chapters || [];

      for (let index = 0; index < chapters.length; index++) {
        const chapter = chapters[index];

        const PROMPT = `Explain the concept in detail on 
          Topic: ${course?.courseOutput?.course?.course_name}, 
          Chapter: ${chapter?.chapter_name}, 
          in JSON Format with list of array with fields: 
          title, description (detailed), and code example (inside <precode> if applicable).`;

        

        const result = await generateChapterContent_AI.sendMessage(PROMPT);
        const rawResponse = result?.response?.text();
        

        const content = safeJSONParse(rawResponse);
        if (!content) {
          console.warn("Skipping invalid chapter:", chapter?.chapter_name);
          continue;
        }

        const videoRes = await service.getVideos(
          `${course?.courseOutput?.course?.course_name}:${chapter?.chapter_name}`
        );
        const videoId = videoRes?.[0]?.id?.videoId || "";

        await db.insert(Chapters).values({
          chapterId: index,
          courseId: course?.courseId,
          content: content,
          videoId: videoId,
        });

         
      }

      await db
        .update(CourseList)
        .set({ publish: true })
        .where(eq(CourseList.courseId, course?.courseId));

      router.replace(`/create-course/${course?.courseId}/finish`);
    } catch (error) {
      console.error("Error generating chapter content:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-10 px-7 md:px-20 lg:px-44 font-bold">
      <h2 className="font-bold text-center text-2xl">Course Layout</h2>

      <LoadingDialog loading={loading} />

      <CourseBasicInfo course={course} refreshData={GetCourse} />
      <CourseDetail course={course} />
      <ChapterList course={course} refreshData={GetCourse} />

      <Button
        onClick={GenerateChapterContent}
        className="bg-purple-600 hover:bg-purple-500 cursor-pointer my-10"
      >
        Generate Course Content
      </Button>
    </div>
  );
}

export default CourseLayoutClient;
