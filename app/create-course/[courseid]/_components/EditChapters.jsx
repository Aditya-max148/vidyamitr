import React, { useEffect, useState } from 'react'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { HiOutlinePencilAlt } from "react-icons/hi";
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { db } from '@/configs/db';
import { CourseList } from '@/configs/schema';
import { eq } from 'drizzle-orm';
import { toast } from "sonner";

function EditChapters({ course, index, onChapterUpdate, refreshData }) {
    const [chapter_name, setChapter_name] = useState('');
    const [about, setAbout] = useState('');

    useEffect(() => {
        const chapter = course?.courseOutput?.chapters?.[index];
        if (chapter) {
            setChapter_name(chapter.chapter_name || '');
            setAbout(chapter.about || '');
        }
    }, [course, index]);

    const onUpdateHandler = async () => {
        try {
            const updatedChapters = [...course.courseOutput.chapters];

            updatedChapters[index] = {
                ...updatedChapters[index],
                chapter_name,
                about
            };

            const updatedCourseOutput = {
                ...course.courseOutput,
                chapters: updatedChapters
            };

            const result = await db.update(CourseList)
                .set({ courseOutput: updatedCourseOutput })
                .where(eq(CourseList.courseId, course.courseId))
                .returning({ id: CourseList.id });

             
            toast.success("Chapter updated successfully!");

            if (onChapterUpdate) {
                onChapterUpdate({
                    ...course,
                    courseOutput: updatedCourseOutput
                });
            }

            if (refreshData) refreshData(true);
        } catch (error) {
            console.error("Error updating chapter:", error);
            toast.error("Failed to update chapter.");
        }
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <HiOutlinePencilAlt className="cursor-pointer" />
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Chapter</DialogTitle>
                    <DialogDescription>
                        Update the chapter details below.
                    </DialogDescription>
                </DialogHeader>

                {/* ✅ Form fields moved outside DialogDescription */}
                <div className="mt-3">
                    <label>Course Title</label>
                    <Input
                        value={chapter_name}
                        onChange={(event) => setChapter_name(event.target.value)}
                    />
                </div>
                <div className="mt-3">
                    <label>Description</label>
                    <Textarea
                        className="h-40"
                        value={about}
                        onChange={(event) => setAbout(event.target.value)}
                    />
                </div>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button
                            onClick={onUpdateHandler}
                            className="bg-purple-600 hover:bg-purple-500 cursor-pointer"
                        >
                            Update
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default EditChapters;
