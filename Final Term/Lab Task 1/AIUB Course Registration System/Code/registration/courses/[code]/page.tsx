// Course detail page: Server Component
import Link from "next/link";
import { notFound } from "next/navigation";
import { student, initialCourses, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  // params is a Promise, so we await it to get the code from the URL
  const { code } = await params;

  // Find the course (URL has a dash, data has a space)
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  // No match: show the 404 page
  if (!course) {
    notFound();
  }

  // First prerequisite the student has not passed (undefined if none)
  const missing = course.prereq.find((p) => !student.completed.includes(p));
  const isFull = course.enrolled >= MAX_SEATS;

  return (
    <main>
      <h1>{course.code}</h1>
      <p>Name: {course.name}</p>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
      <p>
        Seats: {course.enrolled} / {MAX_SEATS}{" "}
        {isFull ? (
          <span className="reg-full">FULL</span>
        ) : (
          <span>({MAX_SEATS - course.enrolled} seats left)</span>
        )}
      </p>

      {/* Eligible or not for this student */}
      {missing ? (
        <p className="reg-full">Not eligible: missing {missing}</p>
      ) : (
        <p className="reg-ok">Eligible</p>
      )}

      <Link href="/registration/courses">← Back to Courses</Link>
    </main>
  );
}