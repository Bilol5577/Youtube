import React from "react";
import { Link } from "react-router-dom";

const Courses = ({ courses, searchTerm }) => {
  const filteredCourses = courses.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full text-white p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
      {filteredCourses.map((course) => (
        <Link
          to={`/courses/${course.id}`}
          key={course.id}
          className="bg-[#1C1C1C] p-4 rounded-xl hover:scale-105 transition-transform duration-200"
        >
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-[300px] object-cover rounded-lg mb-3"
          />
          <h3 className="text-lg font-semibold line-clamp-2 mb-1">
            {course.title}
          </h3>
          <p className="text-gray-400 text-sm mb-1">{course.channel}</p>
          <div className="flex justify-between text-gray-500 text-sm">
            <span>{course.views} views</span>
            <span>{course.published}</span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Courses;
