import Link from "next/link";
import "./registration.css";

// This layout wraps every page inside /registration
export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      {/* Nav bar: Link (not <a>) for every move between pages */}
      <nav className="reg-nav">
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/courses/CSC-2106">Course Detail</Link>
        <Link href="/registration/register">Register</Link>
      </nav>

      {/* Each page is shown here */}
      <div className="reg-main">{children}</div>
    </div>
  );
}