import React, { useState } from "react";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaArrowLeft,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const LoginPage = () => {
  const [userType, setUserType] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    console.log(`${userType} login:`, formData);
    // Add your login logic here
  };

  const handleBack = () => {
    setUserType(null);
    setFormData({ username: "", password: "" });
  };

  // Landing Page - Choice between Student and Teacher
  if (!userType) {
    return (
      <div className="flex flex-col min-h-screen md:flex-row bg-primary text-textPrimary">
        {/* Left Column: Image */}
        <div className="relative order-1 h-64 md:w-1/2 md:h-auto md:order-1">
          <img
            src="/library.jpg"
            alt="School Library"
            className="absolute inset-0 object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primaryDark/70 via-primaryDark/40 to-transparent md:bg-gradient-to-r md:from-primaryDark/80 md:via-primaryDark/40 md:to-primaryDark/80" />

          <div className="absolute text-white md:hidden bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-lg font-bold font-heading">
                Welcome to KDSS
              </h2>
            </div>
            <p className="text-xs font-body text-neutral-100">
              Your gateway to digital learning resources
            </p>
          </div>
        </div>

        {/* Right Column: Login Options */}
        <div className="relative z-10 flex flex-col items-center justify-center order-2 px-6 py-8 text-center md:w-1/2 md:items-start md:text-left sm:px-8 md:px-16 sm:py-12 md:py-0 bg-gradient-to-br from-primary to-neutral md:order-2">
          <div className="w-full max-w-md mt-8 md:mt-0">
            <h1 className="text-3xl font-bold leading-tight xs:text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-heading text-textPrimary">
              KDSS Digital{" "}
              <span className="block text-secondary md:inline">Library</span>
            </h1>

            <div className="mt-4 space-y-2 sm:mt-6 sm:space-y-3">
              <p className="text-base leading-relaxed sm:text-lg md:text-xl font-body text-textSecondary">
                <span className="block font-semibold text-accent">
                  Learning made fun
                </span>
                <span className="block font-semibold text-secondary">
                  Learning made exciting
                </span>
              </p>
            </div>

            {/* Login Type Selection Buttons */}
            <div className="flex flex-col gap-3 mt-8 lg:flex-row xs:flex-row sm:gap-4 sm:mt-12">
              <button
                onClick={() => setUserType("student")}
                className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 sm:gap-3 sm:px-8 sm:py-4 sm:text-base rounded-xl bg-secondary hover:bg-blue-600 hover:shadow-lg active:scale-95 md:hover:-translate-y-1"
              >
                <FaUserGraduate className="text-base sm:text-lg" />
                <span>Student Login</span>
              </button>
              <button
                onClick={() => setUserType("teacher")}
                className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 sm:gap-3 sm:px-8 sm:py-4 sm:text-base rounded-xl bg-success hover:bg-emerald-600 hover:shadow-lg active:scale-95 md:hover:-translate-y-1"
              >
                <FaChalkboardTeacher className="text-base sm:text-lg" />
                <span>Teacher Login</span>
              </button>
            </div>

            <div className="pt-4 mt-8 border-t sm:mt-12 sm:pt-6 border-textSecondary/10">
              <p className="text-xs leading-relaxed sm:text-sm font-body text-textSecondary/80">
                Access thousands of resources, interactive lessons, and digital
                books designed to make learning exciting and accessible.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Login Form Page
  const isStudent = userType === "student";
  const bgColor = isStudent ? "bg-secondary" : "bg-success";
  const hoverColor = isStudent ? "hover:bg-blue-600" : "hover:bg-emerald-600";
  const Icon = isStudent ? FaUserGraduate : FaChalkboardTeacher;
  const title = isStudent ? "Student" : "Teacher";

  return (
    <div className="flex flex-col min-h-screen md:flex-row bg-primary text-textPrimary">
      {/* Left Column: Image */}
      <div className="relative order-1 h-64 md:w-1/2 md:h-auto md:order-1">
        <img
          src="/library.jpg"
          alt="School Library"
          className="absolute inset-0 object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primaryDark/70 via-primaryDark/40 to-transparent md:bg-gradient-to-r md:from-primaryDark/80 md:via-primaryDark/40 md:to-primaryDark/80" />

        <div className="absolute text-white md:hidden bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 mb-1">
            <Icon className="text-lg" />
            <h2 className="text-lg font-bold font-heading">{title} Login</h2>
          </div>
          <p className="text-xs font-body text-neutral-100">
            Sign in to access your learning resources
          </p>
        </div>
      </div>

      {/* Right Column: Login Form */}
      <div className="relative z-10 flex flex-col items-center justify-center order-2 px-6 py-8 md:w-1/2 sm:px-8 md:px-16 sm:py-12 md:py-0 bg-gradient-to-br from-primary to-neutral md:order-2">
        <div className="w-full max-w-md">
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="flex items-center gap-2 mb-6 text-sm transition-colors sm:mb-8 text-textSecondary hover:text-textPrimary"
          >
            <FaArrowLeft />
            <span>Back to login options</span>
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-2 sm:gap-4">
            <Icon
              className={`text-3xl sm:text-4xl ${
                isStudent ? "text-secondary" : "text-success"
              }`}
            />
            <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl font-heading text-textPrimary">
              {title} Login
            </h1>
          </div>

          <p className="mb-6 text-sm sm:mb-8 sm:text-base font-body text-textSecondary">
            Sign in to access your personalized learning dashboard
          </p>

          {/* Login Form */}
          <div className="space-y-4 sm:space-y-5">
            {/* Username Field */}
            <div>
              <label
                htmlFor="username"
                className="block mb-2 text-sm font-semibold sm:text-base text-textPrimary"
              >
                Username or ID
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className="w-full px-4 py-3 text-sm transition-all border-2 border-transparent sm:text-base rounded-xl bg-neutral focus:outline-none focus:border-accent"
                placeholder={`Enter your ${title.toLowerCase()} ID`}
              />
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-semibold sm:text-base text-textPrimary"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 text-sm transition-all border-2 border-transparent sm:text-base rounded-xl bg-neutral focus:outline-none focus:border-accent"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute text-lg transform -translate-y-1/2 right-4 top-1/2 text-textSecondary hover:text-textPrimary"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded accent-accent"
                />
                <span className="text-textSecondary">Remember me</span>
              </label>
              <a
                href="#"
                className="transition-colors text-accent hover:text-secondary"
              >
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className={`w-full flex items-center justify-center gap-3 px-6 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white transition-all duration-300 rounded-xl ${bgColor} ${hoverColor} hover:shadow-lg active:scale-95 md:hover:-translate-y-1 mt-6`}
            >
              <Icon className="text-lg" />
              <span>Sign In as {title}</span>
            </button>
          </div>

          {/* Additional Help */}
          <div className="pt-4 mt-6 text-center border-t sm:mt-8 sm:pt-6 border-textSecondary/10">
            <p className="text-xs sm:text-sm text-textSecondary">
              Need help signing in?{" "}
              <a
                href="#"
                className="font-semibold transition-colors text-accent hover:text-secondary"
              >
                Contact support
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
