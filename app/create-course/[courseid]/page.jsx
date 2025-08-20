import CourseLayoutClient from "./CourseLayoutClient";

export default async function Page({ params }) {
  const { courseid } = await params; // 👈 await params
  return <CourseLayoutClient courseid={courseid} />;
}
