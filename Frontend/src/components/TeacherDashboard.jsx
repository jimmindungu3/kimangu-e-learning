import React, { useState } from "react";
import {
  FaChalkboardTeacher,
  FaBook,
  FaUsers,
  FaChartBar,
  FaCalendarAlt,
  FaBell,
  FaUserCircle,
  FaSearch,
  FaFilter,
  FaEdit,
  FaEye,
  FaDownload,
  FaPlus,
} from "react-icons/fa";

const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedClass, setSelectedClass] = useState("all");

  // Mock data
  const classes = [
    {
      id: 1,
      name: "Mathematics Grade 10",
      students: 32,
      subject: "Math",
      grade: "10",
    },
    {
      id: 2,
      name: "Advanced Physics",
      students: 28,
      subject: "Physics",
      grade: "11",
    },
    {
      id: 3,
      name: "English Literature",
      students: 35,
      subject: "English",
      grade: "10",
    },
    {
      id: 4,
      name: "Chemistry Lab",
      students: 24,
      subject: "Chemistry",
      grade: "12",
    },
  ];

  const assignments = [
    {
      id: 1,
      title: "Algebra Fundamentals",
      class: "Mathematics Grade 10",
      dueDate: "2024-01-15",
      submissions: 28,
      total: 32,
      status: "active",
    },
    {
      id: 2,
      title: "Physics Lab Report",
      class: "Advanced Physics",
      dueDate: "2024-01-18",
      submissions: 20,
      total: 28,
      status: "active",
    },
    {
      id: 3,
      title: "Shakespeare Analysis",
      class: "English Literature",
      dueDate: "2024-01-10",
      submissions: 35,
      total: 35,
      status: "graded",
    },
    {
      id: 4,
      title: "Chemical Reactions",
      class: "Chemistry Lab",
      dueDate: "2024-01-20",
      submissions: 10,
      total: 24,
      status: "active",
    },
  ];

  const students = [
    {
      id: 1,
      name: "Sarah Johnson",
      class: "Mathematics Grade 10",
      progress: 85,
      assignments: 12,
    },
    {
      id: 2,
      name: "Michael Chen",
      class: "Mathematics Grade 10",
      progress: 92,
      assignments: 12,
    },
    {
      id: 3,
      name: "Emily Davis",
      class: "Advanced Physics",
      progress: 78,
      assignments: 8,
    },
    {
      id: 4,
      name: "James Wilson",
      class: "English Literature",
      progress: 95,
      assignments: 15,
    },
  ];

  const stats = [
    {
      label: "Total Classes",
      value: "4",
      icon: FaChalkboardTeacher,
      color: "secondary",
    },
    { label: "Active Students", value: "119", icon: FaUsers, color: "accent" },
    {
      label: "Pending Grading",
      value: "12",
      icon: FaBook,
      color: "textSecondary",
    },
    {
      label: "Avg. Performance",
      value: "87%",
      icon: FaChartBar,
      color: "success",
    },
  ];

  const filteredAssignments =
    selectedClass === "all"
      ? assignments
      : assignments.filter((assignment) => assignment.class === selectedClass);

  return (
    <div className="min-h-screen bg-primary font-body">
      {/* Header */}
      <header className="bg-white border-b border-neutral">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 mx-auto max-w-7xl ">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-xl font-bold font-heading text-textPrimary">
                KDSS Teacher Portal
              </h1>
            </div>

            {/* Navigation */}
            <nav className="hidden space-x-8 md:flex">
              <button
                onClick={() => setActiveTab("overview")}
                className={`font-medium transition-colors border-b-2 pb-1 ${
                  activeTab === "overview"
                    ? "text-secondary border-secondary"
                    : "text-textSecondary border-transparent hover:text-secondary"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("classes")}
                className={`font-medium transition-colors border-b-2 pb-1 ${
                  activeTab === "classes"
                    ? "text-secondary border-secondary"
                    : "text-textSecondary border-transparent hover:text-secondary"
                }`}
              >
                My Classes
              </button>
              <button
                onClick={() => setActiveTab("assignments")}
                className={`font-medium transition-colors border-b-2 pb-1 ${
                  activeTab === "assignments"
                    ? "text-secondary border-secondary"
                    : "text-textSecondary border-transparent hover:text-secondary"
                }`}
              >
                Assignments
              </button>
              <button
                onClick={() => setActiveTab("resources")}
                className={`font-medium transition-colors border-b-2 pb-1 ${
                  activeTab === "resources"
                    ? "text-secondary border-secondary"
                    : "text-textSecondary border-transparent hover:text-secondary"
                }`}
              >
                Resources
              </button>
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 transition-colors text-textSecondary hover:text-secondary">
                <FaBell className="text-xl" />
                <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-accent"></span>
              </button>
              <div className="flex items-center space-x-2 cursor-pointer group">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary">
                  <span className="text-sm font-semibold text-white">TM</span>
                </div>
                <span className="hidden text-sm font-medium transition-colors sm:block text-textPrimary group-hover:text-secondary">
                  Mr. Thompson
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="p-6 mb-8 bg-white border shadow-sm rounded-2xl border-neutral">
          <div className="flex flex-col items-start justify-between md:flex-row md:items-center">
            <div>
              <h1 className="mb-2 text-2xl font-bold md:text-3xl font-heading text-textPrimary">
                Good morning, Mr. Thompson! 📚
              </h1>
              <p className="text-lg text-textSecondary">
                Manage your classes, assignments, and track student progress
              </p>
            </div>
            <button className="flex items-center px-6 py-3 mt-4 space-x-2 font-semibold text-white transition-colors border rounded-lg md:mt-0 bg-secondary hover:bg-blue-600 border-secondary">
              <FaPlus className="text-sm" />
              <span>Create New</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="p-6 bg-white border shadow-sm rounded-xl border-neutral"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-textSecondary">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-2xl font-bold font-heading text-textPrimary">
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className={`p-3 rounded-lg ${
                      stat.color === "secondary"
                        ? "bg-secondary/10 text-secondary"
                        : stat.color === "accent"
                        ? "bg-accent/10 text-accent"
                        : stat.color === "success"
                        ? "bg-success/10 text-success"
                        : "bg-textSecondary/10 text-textSecondary"
                    }`}
                  >
                    <IconComponent className="text-xl" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Column - Classes & Quick Actions */}
          <div className="space-y-6 lg:col-span-1">
            {/* My Classes */}
            <div className="p-6 bg-white border shadow-sm rounded-xl border-neutral">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold font-heading text-textPrimary">
                  My Classes
                </h3>
                <span className="text-sm text-textSecondary">
                  {classes.length} classes
                </span>
              </div>
              <div className="space-y-4">
                {classes.map((classItem) => (
                  <div
                    key={classItem.id}
                    className="p-4 transition-colors border rounded-lg cursor-pointer border-neutral hover:border-secondary group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold transition-colors text-textPrimary group-hover:text-secondary">
                        {classItem.name}
                      </h4>
                      <span className="px-2 py-1 text-xs border rounded bg-primary text-textSecondary border-neutral">
                        {classItem.grade}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-textSecondary">
                      <span>{classItem.subject}</span>
                      <span>{classItem.students} students</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-6 bg-white border shadow-sm rounded-xl border-neutral">
              <h3 className="mb-4 text-lg font-semibold font-heading text-textPrimary">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <button className="flex items-center w-full p-3 space-x-3 text-left transition-colors border border-transparent rounded-lg hover:bg-primary hover:border-neutral">
                  <FaPlus className="text-secondary" />
                  <span className="text-textPrimary">Create Assignment</span>
                </button>
                <button className="flex items-center w-full p-3 space-x-3 text-left transition-colors border border-transparent rounded-lg hover:bg-primary hover:border-neutral">
                  <FaBook className="text-textSecondary" />
                  <span className="text-textPrimary">Add Resource</span>
                </button>
                <button className="flex items-center w-full p-3 space-x-3 text-left transition-colors border border-transparent rounded-lg hover:bg-primary hover:border-neutral">
                  <FaChartBar className="text-textSecondary" />
                  <span className="text-textPrimary">View Analytics</span>
                </button>
                <button className="flex items-center w-full p-3 space-x-3 text-left transition-colors border border-transparent rounded-lg hover:bg-primary hover:border-neutral">
                  <FaCalendarAlt className="text-textSecondary" />
                  <span className="text-textPrimary">Schedule</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Assignments & Students */}
          <div className="space-y-8 lg:col-span-2">
            {/* Assignments Section */}
            <div className="p-6 bg-white border shadow-sm rounded-xl border-neutral">
              <div className="flex flex-col items-start justify-between mb-6 sm:flex-row sm:items-center">
                <h3 className="mb-4 text-lg font-semibold font-heading text-textPrimary sm:mb-0">
                  Recent Assignments
                </h3>
                <div className="flex space-x-2">
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="px-3 py-2 text-sm border rounded-lg bg-primary border-neutral text-textPrimary focus:outline-none focus:ring-2 focus:ring-secondary"
                  >
                    <option value="all">All Classes</option>
                    {classes.map((classItem) => (
                      <option key={classItem.id} value={classItem.name}>
                        {classItem.name}
                      </option>
                    ))}
                  </select>
                  <button className="flex items-center px-4 py-2 space-x-2 text-sm font-semibold text-white transition-colors border rounded-lg bg-secondary hover:bg-blue-600 border-secondary">
                    <FaPlus className="text-xs" />
                    <span>New</span>
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {filteredAssignments.map((assignment) => (
                  <div
                    key={assignment.id}
                    className="p-4 transition-all border rounded-lg border-neutral hover:shadow-md"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="mb-1 font-semibold text-textPrimary">
                          {assignment.title}
                        </h4>
                        <p className="text-sm text-textSecondary">
                          {assignment.class}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs rounded border ${
                          assignment.status === "active"
                            ? "bg-secondary/10 text-secondary border-secondary/20"
                            : "bg-accent/10 text-accent border-accent/20"
                        }`}
                      >
                        {assignment.status === "active" ? "Active" : "Graded"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm text-textSecondary">
                        Due: {new Date(assignment.dueDate).toLocaleDateString()}
                      </div>
                      <div className="text-sm text-textSecondary">
                        {assignment.submissions}/{assignment.total} submitted
                      </div>
                    </div>

                    <div className="w-full h-2 mb-3 border rounded-full bg-neutral border-neutral/50">
                      <div
                        className="h-2 transition-all duration-500 rounded-full bg-secondary"
                        style={{
                          width: `${
                            (assignment.submissions / assignment.total) * 100
                          }%`,
                        }}
                      ></div>
                    </div>

                    <div className="flex space-x-2">
                      <button className="flex items-center justify-center flex-1 py-2 space-x-2 text-sm transition-colors border rounded-lg bg-primary text-textSecondary hover:bg-neutral border-neutral">
                        <FaEye className="text-xs" />
                        <span>View</span>
                      </button>
                      <button className="flex items-center justify-center flex-1 py-2 space-x-2 text-sm transition-colors border rounded-lg bg-primary text-textSecondary hover:bg-neutral border-neutral">
                        <FaEdit className="text-xs" />
                        <span>Grade</span>
                      </button>
                      <button className="flex items-center justify-center flex-1 py-2 space-x-2 text-sm transition-colors border rounded-lg bg-primary text-textSecondary hover:bg-neutral border-neutral">
                        <FaDownload className="text-xs" />
                        <span>Export</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Students */}
            <div className="p-6 bg-white border shadow-sm rounded-xl border-neutral">
              <h3 className="mb-4 text-lg font-semibold font-heading text-textPrimary">
                Top Performing Students
              </h3>
              <div className="space-y-3">
                {students.map((student) => (
                  <div
                    key={student.id}
                    className="flex items-center justify-between p-3 transition-colors border rounded-lg border-neutral hover:bg-primary"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center justify-center w-8 h-8 border rounded-full bg-primary border-neutral">
                        <span className="text-xs font-semibold text-textPrimary">
                          {student.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-textPrimary">
                          {student.name}
                        </div>
                        <div className="text-xs text-textSecondary">
                          {student.class}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-textPrimary">
                        {student.progress}%
                      </div>
                      <div className="text-xs text-textSecondary">
                        {student.assignments} assignments
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
