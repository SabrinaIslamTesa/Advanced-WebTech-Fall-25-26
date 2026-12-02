"use client";
import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS } from "../data";

// 1. COMPONENT: one table row for one course
function CourseRow({
  code,
  name,
  credits,
  prereq,
  enrolled,
  onTake,
}: {
  code: string;
  name: string;
  credits: number;
  prereq: string[];
  enrolled: number;
  onTake: (code: string) => void;
}) {
  const isFull = enrolled >= MAX_SEATS;

  return (
    <tr>
      <td>{code}</td>
      <td>{name}</td>
      <td>{credits}</td>
      <td>{prereq.length === 0 ? "None" : prereq.join(", ")}</td>
      <td>
        {enrolled} / {MAX_SEATS}{" "}
        {isFull && <span className="reg-full">FULL</span>}
      </td>
      <td>
        <button className="reg-small-btn" onClick={() => onTake(code)}>
          Take
        </button>
      </td>
    </tr>
  );
}

// 2. COMPONENT: the list of registered courses with Drop buttons
function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: { code: string; name: string; credits: number }[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div className="reg-box">
      <h2>Registered Courses</h2>
      <p>
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>

      {/* Empty text when nothing is registered */}
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        registered.map((c) => (
          <p key={c.code}>
            {c.code} - {c.name} ({c.credits} cr){" "}
            <button className="reg-small-btn" onClick={() => onDrop(c.code)}>
              Drop
            </button>
          </p>
        ))
      )}
    </div>
  );
}

// 3. THE PAGE
export default function RegisterPage() {
  // STATE: courses (with live enrolled), registered courses, latest message
  const [courses, setCourses] = useState(initialCourses);
  const [registered, setRegistered] = useState<typeof initialCourses>([]);
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(
    null
  );

  // Total credits of registered courses
  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  // Take button: run the 4 checks in order
  function handleTake(code: string) {
    
    // Find the clicked course in the live list
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Check 1: no duplicate
    if (registered.some((r) => r.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, ok: false });
      return;
    }

    // Check 2: prerequisite (first one the student has not passed)
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
        ok: false,
      });
      return;
    }

    // Check 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${code} is FULL (${course.enrolled}/${MAX_SEATS}).`,
        ok: false,
      });
      return;
    }

    // Check 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        ok: false,
      });
      return;
    }

    // All checks passed: add course (new array, no push)
    setRegistered([...registered, course]);
    // Seat count goes up by 1 for this course
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c
      )
    );
    setMessage({ text: `${code} registered successfully.`, ok: true });
  }

    // Drop button: remove the course and give the seat back
  function handleDrop(code: string) {
    // New array without the dropped course (no splice)
    setRegistered(registered.filter((r) => r.code !== code));
    // Seat count goes down by 1 for this course
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c
      )
    );
    setMessage({ text: `${code} dropped.`, ok: true });
  }

  return (
    <main>
      <h1>Register Courses</h1>

      {/* Message area: only the latest message, green or red */}
      {message && (
        <p className={message.ok ? "reg-msg-ok" : "reg-msg-error"}>
          {message.text}
        </p>
      )}

      <RegisteredList
        registered={registered}
        totalCredits={totalCredits}
        onDrop={handleDrop}
      />

      <table className="reg-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {/* LIST: .map() with key = course code */}
          {courses.map((c) => (
            <CourseRow
              key={c.code}
              code={c.code}
              name={c.name}
              credits={c.credits}
              prereq={c.prereq}
              enrolled={c.enrolled}
              onTake={handleTake}
            />
          ))}
        </tbody>
      </table>
    </main>
  );
}