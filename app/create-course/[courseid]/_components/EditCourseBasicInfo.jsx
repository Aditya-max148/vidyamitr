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

function EditCourseBasicInfo({ course, onCourseUpdate, refreshData }) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => { 
        if (course?.courseOutput?.course) {
            setName(course.courseOutput.course.course_name || '');
            setDescription(course.courseOutput.course.description || '');
        }
    }, [course]);

    const onUpdateHandler = async () => {
        const updatedCourseOutput = {
            ...course.courseOutput,
            course: {
                ...course.courseOutput.course,
                course_name: name,
                description: description
            }
        };

        try {
            await db.update(CourseList)
                .set({ courseOutput: JSON.stringify(updatedCourseOutput) }) 
                .where(eq(CourseList.courseId, course.courseId)) 
                .returning({ id: CourseList.id });

            toast.success("Course updated successfully!");

            if (onCourseUpdate) {
                onCourseUpdate({
                    ...course,
                    courseOutput: updatedCourseOutput
                });
            }

        } catch (error) {
            console.error("Error updating course:", error);
            toast.error("Failed to update course.");
        }

        if (refreshData) refreshData(true);
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <HiOutlinePencilAlt className="cursor-pointer" />
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Course Title & Description</DialogTitle>
                    <DialogDescription asChild>
                        <div className='space-y-4 mt-3'>
                            <div>
                                <label className="block mb-1">Course Title</label>
                                <Input 
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block mb-1">Description</label>
                                <Textarea 
                                    className="h-40" 
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>
                        </div>
                    </DialogDescription>
                </DialogHeader>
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
    )
}

export default EditCourseBasicInfo;
