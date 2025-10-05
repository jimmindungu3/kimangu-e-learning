import React from "react";
import { FaUserGraduate, FaChalkboardTeacher } from "react-icons/fa";

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen md:flex-row bg-primary text-textPrimary">
      {/* Left Column: Image */}
      <div className="relative order-1 h-64 md:w-1/2 md:h-auto md:order-1">
        <img
          src="/library.jpg"
          alt="School Library"
          className="absolute inset-0 object-cover w-full h-full"
        />
        {/* Enhanced Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primaryDark/70 via-primaryDark/40 to-transparent md:bg-gradient-to-r md:from-primaryDark/80 md:via-primaryDark/40 md:to-primaryDark/80" />

        {/* Mobile-only content overlay */}
        <div className="absolute text-white md:hidden bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-lg font-bold font-heading">Welcome to KDSS</h2>
          </div>
          <p className="text-xs font-body text-neutral-100">
            Your gateway to digital learning resources
          </p>
        </div>
      </div>

      {/* Right Column: Text & Buttons */}
      <div className="relative z-10 flex flex-col items-center justify-center order-2 px-6 py-8 text-center md:w-1/2 md:items-start md:text-left sm:px-8 md:px-16 sm:py-12 md:py-0 bg-gradient-to-br from-primary to-neutral md:order-2">
        {/* Main Content Container */}
        <div className="w-full max-w-md mt-8 md:mt-0">
          {/* Heading with responsive sizing */}
          <h1 className="text-3xl font-bold leading-tight xs:text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-heading text-textPrimary">
            KDSS Digital{" "}
            <span className="block text-secondary md:inline">Library</span>
          </h1>

          {/* Taglines with better mobile spacing */}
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

          {/* Buttons - Mobile optimized */}
          <div className="flex flex-col gap-3 mt-8 lg:flex-row xs:flex-row sm:gap-4 sm:mt-12">
            <button className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 sm:gap-3 sm:px-8 sm:py-4 sm:text-base rounded-xl bg-secondary hover:bg-blue-600 hover:shadow-lg active:scale-95 md:hover:-translate-y-1">
              <FaUserGraduate className="text-base sm:text-lg" />
              <span>Student Login</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 sm:gap-3 sm:px-8 sm:py-4 sm:text-base rounded-xl bg-success hover:bg-emerald-600 hover:shadow-lg active:scale-95 md:hover:-translate-y-1">
              <FaChalkboardTeacher className="text-base sm:text-lg" />
              <span>Teacher Login</span>
            </button>
          </div>

          {/* Additional Info - Mobile optimized */}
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
};

export default LandingPage;
