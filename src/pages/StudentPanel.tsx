import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Calendar, Trophy, Bell, User, LogOut, FileText, Clock } from "lucide-react";
import logo from "@/assets/logo.png";

const sidebarItems = [
  { icon: User, label: "My Profile" },
  { icon: BookOpen, label: "My Subjects" },
  { icon: FileText, label: "Assignments" },
  { icon: Calendar, label: "Timetable" },
  { icon: Trophy, label: "Results" },
  { icon: Bell, label: "Notices" },
];

const subjects = [
  { name: "Mathematics", teacher: "Mrs. Sharma", grade: "A+" },
  { name: "English", teacher: "Mr. Verma", grade: "A" },
  { name: "Science", teacher: "Mrs. Patel", grade: "A+" },
  { name: "Hindi", teacher: "Mr. Gupta", grade: "B+" },
  { name: "Social Studies", teacher: "Mrs. Singh", grade: "A" },
];

const assignments = [
  { title: "Math Chapter 5 Exercises", due: "Apr 18, 2026", status: "Pending" },
  { title: "Science Project: Solar System", due: "Apr 22, 2026", status: "In Progress" },
  { title: "English Essay Writing", due: "Apr 15, 2026", status: "Submitted" },
];

const timetable = [
  { time: "8:00 AM", subject: "Morning Assembly", room: "Hall" },
  { time: "8:30 AM", subject: "Mathematics", room: "Room 5A" },
  { time: "9:30 AM", subject: "English", room: "Room 5A" },
  { time: "10:30 AM", subject: "Break", room: "-" },
  { time: "11:00 AM", subject: "Science", room: "Lab 2" },
  { time: "12:00 PM", subject: "Hindi", room: "Room 5A" },
  { time: "1:00 PM", subject: "Lunch", room: "-" },
  { time: "2:00 PM", subject: "Art / Sports", room: "Ground" },
];

const results = [
  { exam: "Unit Test 1", subject: "Mathematics", marks: "48/50", grade: "A+" },
  { exam: "Unit Test 1", subject: "English", marks: "44/50", grade: "A" },
  { exam: "Unit Test 1", subject: "Science", marks: "47/50", grade: "A+" },
  { exam: "Unit Test 1", subject: "Social Studies", marks: "42/50", grade: "A" },
];

const notices = [
  { title: "Science exhibition on Monday", date: "April 21, 2026" },
  { title: "Parents meeting next Friday", date: "April 25, 2026" },
  { title: "Submit art project by this week", date: "April 18, 2026" },
];

const statCards = [
  { label: "Attendance", value: "94%", icon: Clock },
  { label: "Assignments Done", value: "18/22", icon: FileText },
  { label: "Current Rank", value: "#3", icon: Trophy },
  { label: "Upcoming Tests", value: "2", icon: Calendar },
];

const StudentPanel = () => {
  const [active, setActive] = useState("My Profile");
  const storedAuth = window.localStorage.getItem("ak-kids-auth");
  const parsedAuth = storedAuth ? (JSON.parse(storedAuth) as { user?: { email?: string } }) : null;
  const userEmail = parsedAuth?.user?.email?.trim() || "student@example.com";
  const firstName = userEmail.split("@")[0]?.split(/[.\s_-]+/)[0] || "Student";

  const renderContent = () => {
    if (active === "My Profile") {
      return (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statCards.map((item) => (
              <div key={item.label} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg gradient-secondary">
                  <item.icon size={20} className="text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="font-heading text-xl text-foreground">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 font-heading text-lg text-foreground">Student Details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-muted p-4">
                <p className="text-xs text-muted-foreground">Student Name</p>
                <p className="mt-1 font-semibold text-foreground">{firstName}</p>
              </div>
              <div className="rounded-lg bg-muted p-4">
                <p className="text-xs text-muted-foreground">Class</p>
                <p className="mt-1 font-semibold text-foreground">5A</p>
              </div>
              <div className="rounded-lg bg-muted p-4">
                <p className="text-xs text-muted-foreground">Roll Number</p>
                <p className="mt-1 font-semibold text-foreground">12</p>
              </div>
              <div className="rounded-lg bg-muted p-4">
                <p className="text-xs text-muted-foreground">Academic Year</p>
                <p className="mt-1 font-semibold text-foreground">2026 - 2027</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (active === "My Subjects") {
      return (
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 font-heading text-lg text-foreground">My Subjects</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {subjects.map((subject) => (
              <div key={subject.name} className="rounded-xl border border-border bg-muted/50 p-4">
                <p className="font-semibold text-foreground">{subject.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{subject.teacher}</p>
                <p className="mt-3 text-sm font-bold text-primary">Current Grade: {subject.grade}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (active === "Assignments") {
      return (
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 font-heading text-lg text-foreground">Assignments</h2>
          <div className="space-y-4">
            {assignments.map((assignment) => (
              <div key={assignment.title} className="rounded-xl border border-border p-4">
                <p className="font-semibold text-foreground">{assignment.title}</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-muted-foreground">Due: {assignment.due}</p>
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-bold ${
                      assignment.status === "Submitted"
                        ? "bg-secondary/20 text-secondary"
                        : assignment.status === "In Progress"
                          ? "bg-accent/40 text-accent-foreground"
                          : "bg-destructive/20 text-destructive"
                    }`}
                  >
                    {assignment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (active === "Timetable") {
      return (
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 font-heading text-lg text-foreground">Today's Timetable</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {timetable.map((slot) => (
              <div key={`${slot.time}-${slot.subject}`} className="rounded-xl border border-border bg-muted/50 p-4">
                <p className="text-xs text-muted-foreground">{slot.time}</p>
                <p className="mt-1 font-semibold text-foreground">{slot.subject}</p>
                <p className="mt-1 text-sm text-muted-foreground">{slot.room}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (active === "Results") {
      return (
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 font-heading text-lg text-foreground">Results</h2>
          <div className="space-y-4">
            {results.map((result) => (
              <div key={`${result.exam}-${result.subject}`} className="rounded-xl border border-border p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-foreground">{result.subject}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{result.exam}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-heading text-primary">{result.marks}</p>
                    <p className="text-sm text-muted-foreground">Grade {result.grade}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 font-heading text-lg text-foreground">Notices</h2>
        <div className="space-y-4">
          {notices.map((notice) => (
            <div key={notice.title} className="rounded-xl border border-border p-4">
              <p className="font-semibold text-foreground">{notice.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{notice.date}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-64 flex-col border-r border-border bg-card p-4 md:flex">
        <div className="mb-8 flex items-center gap-3">
          <img src={logo} alt="Logo" width={32} height={32} />
          <span className="font-heading text-sm text-secondary">Student Portal</span>
        </div>
        <nav className="flex-1 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                active === item.label ? "gradient-secondary text-primary-foreground" : "text-foreground hover:bg-muted"
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>
        <Link to="/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-muted">
          <LogOut size={18} /> Logout
        </Link>
      </aside>

      <main className="flex-1 p-6 md:p-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="mb-8">
            <h1 className="font-heading text-2xl text-foreground">Welcome, {firstName}!</h1>
            <p className="text-sm text-muted-foreground">Class 5A | Roll No. 12 | AK Kids School</p>
          </div>

          <div className="mb-6 flex flex-wrap gap-2 md:hidden">
            {sidebarItems.map((item) => (
              <button
                key={item.label}
                onClick={() => setActive(item.label)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active === item.label
                    ? "gradient-secondary text-primary-foreground"
                    : "border border-border bg-card text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {renderContent()}
        </motion.div>
      </main>
    </div>
  );
};

export default StudentPanel;
