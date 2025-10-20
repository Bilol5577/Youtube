import React from "react";
import { Link } from "react-router-dom";

const Sports = ({ sports = [], searchTerm }) => {
  const filteredSports = sports.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-5 w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {filteredSports.length > 0 ? (
        filteredSports.map((item) => (
          <div
            key={item.id}
            className="bg-[#1E1E1E] p-4 rounded-xl shadow-md hover:scale-105 transition-transform"
          >
            <Link to={`/sports/${item.id}`}>
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-48 object-cover rounded-lg mb-3"
              />
              <h2 className="text-lg font-semibold text-white">{item.title}</h2>
              <p className="text-gray-400 text-sm mt-1">{item.channel}</p>
              <p className="text-gray-500 text-xs mt-1">
                {item.views} • {item.published}
              </p>
            </Link>
          </div>
        ))
      ) : (
        <p className="text-gray-400 col-span-full text-center">
          Sport videolari topilmadi 😔
        </p>
      )}
    </div>
  );
};

export default Sports;
