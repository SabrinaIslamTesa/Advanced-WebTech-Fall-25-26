// Home page: Server Component (no "use client", no state)
import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <main>
      <h1>Welcome, {student.name}</h1>
      <p>AIUB Course Registration System</p>

      {/* 1. Student info */}
      <h2>Student Info</h2>
      <p>Name: {student.name}</p>
      <p>ID: {student.id}</p>
      <p>Completed courses: {student.completed.join(", ")}</p>

      {/* 2. The 4 rules (checked in this order) */}
      <h2>Registration Rules</h2>
      <ol>
        <li>No duplicate: You cannot take the same course twice.</li>
        <li>Prerequisite: You must have passed the prerequisite course.</li>
        <li>Seat limit: A course can have at most {MAX_SEATS} students.</li>
        <li>Credit limit: Total credits must be {MAX_CREDITS} or less.</li>
      </ol>

      {/* 3. Button to start registration */}
      <Link href="/registration/register" className="reg-btn">
        Start Registration
      </Link>
    </main>
  );
}