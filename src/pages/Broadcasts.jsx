import React from "react";
import { Link } from "react-router-dom";

const Broadcasts = ({ broadcasts, searchTerm }) => {
  const filtered = broadcasts.filter((b) =>
    b.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
      {filtered.map((item) => (
        <div
          key={item.id}
          className="bg-[#1E1E1E] h-[400px] rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer"
        >
          <Link to={`/broadcasts/${item.id}`}>
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-[300px] object-cover"
            />
          </Link>

          <div className="p-3">
            <h3 className="text-white font-semibold text-lg mb-1">
              {item.title}
            </h3>
            <p className="text-gray-400 text-sm">{item.channel}</p>
            <div className="flex justify-between text-gray-500 text-xs mt-2">
              <span>{item.views} views</span>
              <span>{item.date}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Broadcasts;
