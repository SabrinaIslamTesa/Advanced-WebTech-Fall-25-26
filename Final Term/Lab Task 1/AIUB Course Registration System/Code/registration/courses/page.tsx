// Offered courses page: Server Component (only shows data)
import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

// One table row for one course (props with types)
function CourseRow({
  code,
  name,
  credits,
  prereq,
  enrolled,
}: {
  code: string;
  name: string;
  credits: number;
  prereq: string[];
  enrolled: number;
}) {
  // Course is full when enrolled reaches the max
  const isFull = enrolled >= MAX_SEATS;

  return (
    <tr>
      {/* Code links to detail page (space becomes dash in the URL) */}
      <td>
        <Link href={`/registration/courses/${code.replace(" ", "-")}`}>
          {code}
        </Link>
      </td>
      <td>{name}</td>
      <td>{credits}</td>
      {/* Show None when there is no prerequisite */}
      <td>{prereq.length === 0 ? "None" : prereq.join(", ")}</td>
      <td>
        {enrolled} / {MAX_SEATS}
      </td>
      <td>
        {isFull ? (
          <span className="reg-full">FULL</span>
        ) : (
          <span>{MAX_SEATS - enrolled} seats left</span>
        )}
      </td>
    </tr>
  );
}

export default function CoursesPage() {
  return (
    <main>
      <h1>Offered Courses</h1>
      <p>Total courses: {initialCourses.length}</p>

      <table className="reg-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {/* LIST: .map() makes one row per course, key = course code */}
          {initialCourses.map((c) => (
            <CourseRow
              key={c.code}
              code={c.code}
              name={c.name}
              credits={c.credits}
              prereq={c.prereq}
              enrolled={c.enrolled}
            />
          ))}
        </tbody>
      </table>
    </main>
  );
}