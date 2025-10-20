import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { MdOutlineSwitchAccount } from "react-icons/md";
import {
  FaGoogle,
  FaTrashAlt,
  FaListUl,
  FaBookmark,
  FaHeart,
  FaBell,
  FaVideo,
} from "react-icons/fa";

const Account = () => {
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [history, setHistory] = useState([]);
  const [playlist, setPlaylist] = useState([]);
  const [savedVideos, setSavedVideos] = useState([]);
  const [likedVideos, setLikedVideos] = useState([]);
  const [subscribedChannels, setSubscribedChannels] = useState([]);
  const [createdVideos, setCreatedVideos] = useState([]);

  // 🔹 localStorage’dagi ma’lumotlarni olish
  useEffect(() => {
    setUsername(localStorage.getItem("username") || "");
    setEmail(localStorage.getItem("email") || "");
    setHistory(JSON.parse(localStorage.getItem("history")) || []);
    setPlaylist(JSON.parse(localStorage.getItem("playlist")) || []);
    setSavedVideos(JSON.parse(localStorage.getItem("savedVideos")) || []);
    setLikedVideos(JSON.parse(localStorage.getItem("likedVideos")) || []);
    setSubscribedChannels(
      JSON.parse(localStorage.getItem("subscribedChannels")) || []
    );
    setCreatedVideos(JSON.parse(localStorage.getItem("createdVideos")) || []);
  }, []);

  // 🧭 Scroll funksiyasi
  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    }
  }, [location]);

  // 🟢 Gradient funksiyasi — himoya bilan
  const getRandomGradientFromName = (name = "Unknown") => {
    if (!name || typeof name !== "string") name = "Unknown";
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue1 = Math.abs(hash % 360);
    const hue2 = (hue1 + 60) % 360;
    const angle = hash % 360;
    return `linear-gradient(${angle}deg, hsl(${hue1}, 80%, 55%), hsl(${hue2}, 80%, 60%))`;
  };

  // 🔹 Tozalash funksiyalari
  const clearHistory = () => {
    localStorage.removeItem("history");
    setHistory([]);
  };
  const clearPlaylist = () => {
    localStorage.removeItem("playlist");
    setPlaylist([]);
  };
  const clearSaved = () => {
    localStorage.removeItem("savedVideos");
    setSavedVideos([]);
  };
  const clearLiked = () => {
    localStorage.removeItem("likedVideos");
    setLikedVideos([]);
  };
  const clearSubscribed = () => {
    localStorage.removeItem("subscribedChannels");
    setSubscribedChannels([]);
  };
  const clearCreated = () => {
    localStorage.removeItem("createdVideos");
    setCreatedVideos([]);
  };

  // 🔹 Video grid
  const renderVideoGrid = (list) => (
    <div className="grid grid-cols-4 gap-5">
      {list.map((item) => (
        <div
          key={item.id}
          className="bg-[#1c1c1c] p-3 rounded-xl hover:bg-[#2a2a2a] transition-all cursor-pointer"
          onClick={() => (window.location.href = `/video/${item.id}`)}
        >
          <img
            src={
              item.thumbnail?.startsWith("http")
                ? item.thumbnail
                : item.thumbnail
                ? `/images/${item.thumbnail}`
                : "/images/default.jpg"
            }
            alt={item.title}
            className="w-full h-[220px] rounded-lg object-cover"
          />
          <div className="flex items-start gap-3 mt-3">
            <div
              className="w-[55px] h-[55px] text-[22px] flex items-center justify-center rounded-full"
              style={{
                background: getRandomGradientFromName(item.channel || "My Channel"),
              }}
            >
              {(item.channel || "M")[0].toUpperCase()}
            </div>
            <div className="flex flex-col">
              <h3 className="text-lg font-semibold line-clamp-2">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {item.channel || "My Channel"}
              </p>
              <p className="text-gray-500 text-sm">{item.date || "today"}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  // 🔹 Subscribed Channels grid
  const renderChannelGrid = (channels) => (
    <div className="grid grid-cols-5 gap-5">
      {channels.map((ch, index) => (
        <div
          key={index}
          className="flex flex-col items-center bg-[#1c1c1c] p-4 rounded-xl hover:bg-[#2a2a2a] transition-all cursor-pointer"
        >
          <div
            className="w-[100px] h-[100px] rounded-full flex items-center justify-center text-[35px] font-bold mb-3"
            style={{ background: getRandomGradientFromName(ch.channel || "Unknown") }}
          >
            {ch.channel ? ch.channel[0].toUpperCase() : "?"}
          </div>
          <h3 className="text-lg font-semibold">{ch.channel || "Unknown"}</h3>
          <p className="text-gray-400 text-sm">{ch.subscribers || "No subs"}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full text-white bg-[#0F0F0F] min-h-screen p-8">
      {/* 👤 Profil */}
      <div className="flex items-center gap-8 border-b border-gray-700 pb-6 mb-8">
        <div className="text-[85px] bg-[#065FD4] text-white flex items-center justify-center cursor-pointer w-[180px] h-[160px] rounded-full">
          {username ? username[0].toUpperCase() : "?"}
        </div>
        <div>
          <h1 className="text-[40px] font-bold">{username || "User"}</h1>
          <p className="text-[20px] text-gray-400">
            {email || "example@gmail.com"}
          </p>
          <div className="flex gap-[20px] mt-[10px]">
            <button className="bg-[#ffffff1d] h-[40px] px-[15px] rounded-full flex items-center gap-[5px]">
              <MdOutlineSwitchAccount className="text-[20px]" /> Change account
            </button>
            <button className="bg-[#ffffff1d] h-[40px] px-[15px] rounded-full flex items-center gap-[5px]">
              <FaGoogle className="text-[20px]" /> Account Google
            </button>
          </div>
        </div>
      </div>

      {/* 🎞 HISTORY */}
      <Section
        id="history"
        title="History"
        icon={<FaTrashAlt />}
        list={history}
        clearFunc={clearHistory}
        emptyText="Siz hali hech qanday video ko‘rmadingiz 🎥"
        render={renderVideoGrid}
      />

      {/* 🎵 PLAYLIST */}
      <Section
        id="playlist"
        title="Playlist"
        icon={<FaListUl className="text-blue-400" />}
        list={playlist}
        clearFunc={clearPlaylist}
        emptyText="Siz hali hech qanday video playlistga qo‘shmagansiz 🎶"
        render={renderVideoGrid}
      />

      {/* 💾 SAVED VIDEOS */}
      <Section
        id="saved"
        title="Saved Videos"
        icon={<FaBookmark className="text-yellow-400" />}
        list={savedVideos}
        clearFunc={clearSaved}
        emptyText="Siz hali hech qanday video saqlamagansiz 💾"
        render={renderVideoGrid}
      />

      {/* ❤️ LIKED VIDEOS */}
      <Section
        id="liked"
        title="Liked Videos"
        icon={<FaHeart className="text-red-500" />}
        list={likedVideos}
        clearFunc={clearLiked}
        emptyText="Siz hali hech qanday videoga like bosmagansiz 👍"
        render={renderVideoGrid}
      />

      {/* 🔔 SUBSCRIBED CHANNELS */}
      <Section
        id="subscribed"
        title="Subscribed Channels"
        icon={<FaBell className="text-blue-300" />}
        list={subscribedChannels}
        clearFunc={clearSubscribed}
        emptyText="Siz hali hech bir kanalga obuna bo‘lmagansiz 🔔"
        render={renderChannelGrid}
      />

      {/* 🧑‍💻 MY CREATED VIDEOS */}
      <Section
        id="created"
        title="My Created Videos"
        icon={<FaVideo className="text-green-400" />}
        list={createdVideos}
        clearFunc={clearCreated}
        emptyText="Siz hali hech qanday video yaratmagansiz ✍️"
        render={renderVideoGrid}
      />
    </div>
  );
};

// 🔹 Reusable Section Component
const Section = ({ id, title, icon, list, clearFunc, emptyText, render }) => (
  <div id={id} className="mb-12 scroll-mt-24">
    <div className="flex justify-between items-center mb-5">
      <h1 className="text-[35px] font-bold flex items-center gap-2">
        {icon} {title}
      </h1>
      {list.length > 0 && (
        <button
          onClick={clearFunc}
          className="flex items-center gap-2 bg-[#ffffff1a] hover:bg-[#ffffff33] px-4 py-2 rounded-lg transition-all"
        >
          <FaTrashAlt /> Clear {title.toLowerCase()}
        </button>
      )}
    </div>
    {list.length === 0 ? (
      <p className="text-gray-400 text-lg">{emptyText}</p>
    ) : (
      render(list)
    )}
  </div>
);

export default Account;
