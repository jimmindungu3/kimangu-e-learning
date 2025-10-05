import React, { useState } from "react";
import {
  FaBook,
  FaSearch,
  FaBookmark,
  FaHistory,
  FaBell,
  FaUserCircle,
  FaFilter,
  FaPlayCircle,
  FaGraduationCap,
  FaChartLine,
  FaClock,
} from "react-icons/fa";

const StudentLandingPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  // Mock data for resources
  const resources = [
    {
      id: 1,
      title: "Mathematics Grade 10",
      type: "textbook",
      subject: "Mathematics",
      grade: "10",
      progress: 75,
      isBookmarked: true,
      timeEstimate: "2 hours",
      chapters: 12,
    },
    {
      id: 2,
      title: "Physics Interactive Lab",
      type: "interactive",
      subject: "Physics",
      grade: "11",
      progress: 30,
      isBookmarked: false,
      timeEstimate: "45 mins",
      chapters: 8,
    },
    {
      id: 3,
      title: "English Literature Guide",
      type: "guide",
      subject: "English",
      grade: "10",
      progress: 100,
      isBookmarked: true,
      timeEstimate: "1 hour",
      chapters: 6,
    },
    {
      id: 4,
      title: "Chemistry Video Series",
      type: "video",
      subject: "Chemistry",
      grade: "12",
      progress: 0,
      isBookmarked: false,
      timeEstimate: "3 hours",
      chapters: 15,
    },
  ];

  const categories = [
    { id: "all", name: "All Resources", icon: FaBook },
    { id: "textbook", name: "Textbooks", icon: FaBook },
    { id: "video", name: "Videos", icon: FaPlayCircle },
    { id: "interactive", name: "Interactive", icon: FaGraduationCap },
    { id: "guide", name: "Study Guides", icon: FaBookmark },
  ];

  const filteredResources =
    activeCategory === "all"
      ? resources
      : resources.filter((resource) => resource.type === activeCategory);

  return (
    <div className="min-h-screen bg-primary font-body">
      {/* Header */}
      <header className="bg-white border-b border-neutral">
        <div className="px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-xl font-bold font-heading text-textPrimary">
                KDSS Digital Library
              </h1>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a
                href="#"
                className="text-textSecondary hover:text-secondary font-medium transition-colors border-b-2 border-transparent hover:border-secondary pb-1"
              >
                Dashboard
              </a>
              <a
                href="#"
                className="text-textSecondary hover:text-secondary font-medium transition-colors border-b-2 border-transparent hover:border-secondary pb-1"
              >
                My Courses
              </a>
              <a
                href="#"
                className="text-textSecondary hover:text-secondary font-medium transition-colors border-b-2 border-transparent hover:border-secondary pb-1"
              >
                Resources
              </a>
              <a
                href="#"
                className="text-textSecondary hover:text-secondary font-medium transition-colors border-b-2 border-transparent hover:border-secondary pb-1"
              >
                Assignments
              </a>
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-textSecondary hover:text-secondary transition-colors">
                <FaBell className="text-xl" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full"></span>
              </button>
              <div className="flex items-center space-x-2 cursor-pointer group">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">JS</span>
                </div>
                <span className="hidden sm:block text-sm font-medium text-textPrimary group-hover:text-secondary transition-colors">
                  John Student
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-2xl p-6 mb-8 border border-neutral shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-heading text-textPrimary mb-2">
                Welcome back, John! 👋
              </h1>
              <p className="text-textSecondary text-lg">
                Continue your learning journey with 3 new resources available
              </p>
            </div>
            <div className="mt-4 md:mt-0 bg-primary rounded-lg p-4 border border-neutral">
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-2xl font-bold font-heading text-textPrimary">
                    12
                  </div>
                  <div className="text-sm text-textSecondary">Courses</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold font-heading text-accent">
                    8
                  </div>
                  <div className="text-sm text-textSecondary">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold font-heading text-secondary">
                    24
                  </div>
                  <div className="text-sm text-textSecondary">Resources</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-neutral">
              <h3 className="font-semibold font-heading text-textPrimary text-lg mb-4">
                Learning Progress
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-textSecondary">Weekly Progress</span>
                    <span className="font-semibold text-textPrimary">65%</span>
                  </div>
                  <div className="w-full bg-neutral rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full"
                      style={{ width: "65%" }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-primary rounded-lg border border-neutral">
                  <div className="flex items-center space-x-2">
                    <FaClock className="text-textSecondary" />
                    <span className="text-textSecondary">Assignments Due</span>
                  </div>
                  <span className="px-2 py-1 bg-secondary text-white text-sm font-semibold rounded">
                    3
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-primary rounded-lg border border-neutral">
                  <div className="flex items-center space-x-2">
                    <FaChartLine className="text-textSecondary" />
                    <span className="text-textSecondary">Upcoming Tests</span>
                  </div>
                  <span className="px-2 py-1 bg-accent text-white text-sm font-semibold rounded">
                    2
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-neutral">
              <h3 className="font-semibold font-heading text-textPrimary text-lg mb-4">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <button className="w-full flex items-center space-x-3 p-3 text-left rounded-lg hover:bg-primary transition-colors border border-transparent hover:border-neutral">
                  <FaBook className="text-secondary" />
                  <span className="text-textPrimary">My Textbooks</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 text-left rounded-lg hover:bg-primary transition-colors border border-transparent hover:border-neutral">
                  <FaBookmark className="text-textSecondary" />
                  <span className="text-textPrimary">Bookmarks</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 text-left rounded-lg hover:bg-primary transition-colors border border-transparent hover:border-neutral">
                  <FaHistory className="text-textSecondary" />
                  <span className="text-textPrimary">Recent Activity</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search Bar */}
            <div className="bg-white rounded-xl shadow-sm p-4 mb-6 border border-neutral">
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                <div className="flex-1 relative">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" />
                  <input
                    type="text"
                    placeholder="Search resources, courses, assignments..."
                    className="w-full pl-10 pr-4 py-3 bg-primary border border-neutral rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent text-textPrimary placeholder-textSecondary/60"
                  />
                </div>
                <button className="px-6 py-3 bg-secondary text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2 font-semibold border border-secondary">
                  <FaFilter className="text-sm" />
                  <span>Filter</span>
                </button>
              </div>
            </div>

            {/* Categories */}
            <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
              {categories.map(({ id, name, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveCategory(id)}
                  className={`px-4 py-3 rounded-lg whitespace-nowrap transition-all flex items-center space-x-2 border ${
                    activeCategory === id
                      ? "bg-secondary text-white border-secondary shadow-sm"
                      : "bg-white text-textSecondary hover:bg-primary border-neutral"
                  }`}
                >
                  <Icon className="text-sm" />
                  <span className="font-medium">{name}</span>
                </button>
              ))}
            </div>

            {/* Resources Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredResources.map((resource) => (
                <div
                  key={resource.id}
                  className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 border border-neutral"
                >
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold font-heading text-textPrimary text-lg mb-2">
                          {resource.title}
                        </h3>
                        <div className="flex items-center space-x-2 text-sm mb-3">
                          <span className="px-2 py-1 bg-primary text-textSecondary rounded-md capitalize border border-neutral">
                            {resource.subject}
                          </span>
                          <span className="px-2 py-1 bg-neutral text-textSecondary rounded-md border border-neutral/50">
                            Grade {resource.grade}
                          </span>
                          <span className="px-2 py-1 bg-primary text-textSecondary rounded-md border border-neutral">
                            {resource.chapters} chapters
                          </span>
                        </div>
                      </div>
                      <button
                        className={`p-2 rounded-lg transition-colors border ${
                          resource.isBookmarked
                            ? "bg-accent/10 text-accent border-accent/20"
                            : "bg-primary text-textSecondary hover:text-secondary border-neutral"
                        }`}
                      >
                        <FaBookmark className="text-sm" />
                      </button>
                    </div>

                    {/* Progress Section */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-textSecondary">Progress</span>
                        <span
                          className={`font-semibold ${
                            resource.progress === 100
                              ? "text-accent"
                              : "text-secondary"
                          }`}
                        >
                          {resource.progress}%
                        </span>
                      </div>
                      <div className="w-full bg-neutral rounded-full h-2 border border-neutral/50">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${
                            resource.progress === 100
                              ? "bg-accent"
                              : "bg-secondary"
                          }`}
                          style={{ width: `${resource.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Time Estimate */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2 text-textSecondary text-sm">
                        <FaClock className="text-xs" />
                        <span>{resource.timeEstimate}</span>
                      </div>
                      <span className="text-xs px-2 py-1 bg-primary text-textSecondary rounded border border-neutral capitalize">
                        {resource.type}
                      </span>
                    </div>

                    {/* Action Button */}
                    <button
                      className={`w-full py-3 rounded-lg font-semibold transition-all border ${
                        resource.progress === 0
                          ? "bg-secondary text-white hover:bg-blue-600 border-secondary"
                          : resource.progress === 100
                          ? "bg-accent text-white hover:bg-emerald-600 border-accent"
                          : "bg-secondary text-white hover:bg-blue-600 border-secondary"
                      }`}
                    >
                      {resource.progress === 0
                        ? "Start Learning"
                        : resource.progress === 100
                        ? "Review Content"
                        : "Continue Learning"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="mt-8 bg-white rounded-xl shadow-sm p-6 border border-neutral">
              <h3 className="font-semibold font-heading text-textPrimary text-lg mb-4">
                Recent Activity
              </h3>
              <div className="space-y-3">
                {[
                  {
                    action: "Completed",
                    item: "Mathematics Chapter 5",
                    time: "2 hours ago",
                    color: "accent",
                  },
                  {
                    action: "Started",
                    item: "Physics Lab Simulation",
                    time: "1 day ago",
                    color: "secondary",
                  },
                  {
                    action: "Bookmarked",
                    item: "English Literature Notes",
                    time: "2 days ago",
                    color: "textSecondary",
                  },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-primary transition-colors border border-transparent hover:border-neutral"
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${
                        activity.color === "accent"
                          ? "bg-accent"
                          : activity.color === "secondary"
                          ? "bg-secondary"
                          : "bg-textSecondary"
                      }`}
                    ></div>
                    <div className="flex-1">
                      <span className="font-medium text-textPrimary">
                        {activity.action}
                      </span>
                      <span className="text-textSecondary">
                        {" "}
                        {activity.item}
                      </span>
                    </div>
                    <span className="text-sm text-textSecondary flex-shrink-0">
                      {activity.time}
                    </span>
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

export default StudentLandingPage;
