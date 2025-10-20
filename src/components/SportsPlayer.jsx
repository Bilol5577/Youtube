import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from "../data.json";
import {
  AiOutlineLike,
  AiFillLike,
  AiOutlineDislike,
  AiFillDislike,
} from "react-icons/ai";
import { FaShare, FaRegBookmark, FaBookmark, FaFootballBall } from "react-icons/fa";

const SportsPlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [sportsList, setSportsList] = useState([]);
  const [video, setVideo] = useState(null);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const all = data.sports || [];
    const found = all.find((s) => s.id.toString() === id);
    setSportsList(all);
    setVideo(found);

    if (!found) return;

    const likedList = JSON.parse(localStorage.getItem("likedSports")) || [];
    setLiked(likedList.some((v) => v.id === found.id));

    const savedList = JSON.parse(localStorage.getItem("savedSports")) || [];
    setSaved(savedList.some((v) => v.id === found.id));

    const subs = JSON.parse(localStorage.getItem("subscribedSportsChannels")) || [];
    setSubscribed(subs.some((v) => v.channel === found.channel));

    const history = JSON.parse(localStorage.getItem("sportsHistory")) || [];
    if (!history.some((v) => v.id === found.id)) {
      const updated = [
        {
          id: found.id,
          title: found.title,
          thumbnail: found.thumbnail,
          channel: found.channel,
          published: found.published,
        },
        ...history,
      ];
      localStorage.setItem("sportsHistory", JSON.stringify(updated));
    }
  }, [id]);

  if (!video)
    return (
      <div className="text-white text-center p-10 text-2xl">
        Video topilmadi 😢
      </div>
    );

  // ❤️ Like
  const handleLike = () => {
    const likedList = JSON.parse(localStorage.getItem("likedSports")) || [];
    const exists = likedList.find((v) => v.id === video.id);

    if (exists) {
      const updated = likedList.filter((v) => v.id !== video.id);
      localStorage.setItem("likedSports", JSON.stringify(updated));
      setLiked(false);
    } else {
      const updated = [
        {
          id: video.id,
          title: video.title,
          channel: video.channel,
          thumbnail: video.thumbnail,
        },
        ...likedList,
      ];
      localStorage.setItem("likedSports", JSON.stringify(updated));
      setLiked(true);
      setDisliked(false);
    }
  };

  // 👎 Dislike
  const handleDislike = () => {
    setDisliked(!disliked);
    if (!disliked) setLiked(false);
  };

  // 💾 Save
  const handleSave = () => {
    const savedList = JSON.parse(localStorage.getItem("savedSports")) || [];
    const exists = savedList.find((v) => v.id === video.id);

    if (exists) {
      const updated = savedList.filter((v) => v.id !== video.id);
      localStorage.setItem("savedSports", JSON.stringify(updated));
      setSaved(false);
    } else {
      const updated = [
        {
          id: video.id,
          title: video.title,
          thumbnail: video.thumbnail,
          channel: video.channel,
        },
        ...savedList,
      ];
      localStorage.setItem("savedSports", JSON.stringify(updated));
      setSaved(true);
    }
  };

  // 🔔 Subscribe
  const handleSubscribe = () => {
    const subs = JSON.parse(localStorage.getItem("subscribedSportsChannels")) || [];

    if (subscribed) {
      const updated = subs.filter((ch) => ch.channel !== video.channel);
      localStorage.setItem("subscribedSportsChannels", JSON.stringify(updated));
      setSubscribed(false);
    } else {
      const updated = [
        ...subs,
        { channel: video.channel, thumbnail: video.thumbnail },
      ];
      localStorage.setItem("subscribedSportsChannels", JSON.stringify(updated));
      setSubscribed(true);
    }
  };

  // 🎬 YouTube video ID
  const videoId = video.thumbnail.includes("youtube.com")
    ? video.thumbnail.split("/vi/")[1]?.split("/")[0]
    : null;

  return (
    <div className="flex-1 px-10 h-[calc(100vh-80px)] overflow-y-auto bg-[#0F0F0F] text-white">
      <div className="flex gap-10 mt-10">
        {/* 🎥 Chap tomon — Video */}
        <div className="flex-1">
          <div className="w-full h-[750px] bg-black rounded-xl overflow-hidden shadow-[0_0_80px_30px_rgba(255,255,255,0.1)]">
            {videoId ? (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}`}
                title={video.title}
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              ></iframe>
            ) : (
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <h1 className="text-3xl font-bold mt-4">{video.title}</h1>
          <div className="flex items-center gap-[40px] mt-2">
            <p className="text-gray-400 text-lg">{video.channel}</p>
            <button
              onClick={handleSubscribe}
              className={`px-6 py-2 rounded-full text-lg font-semibold transition ${
                subscribed
                  ? "bg-gray-700 hover:bg-gray-600"
                  : "bg-red-600 hover:bg-red-700"
              }`}
            >
              {subscribed ? "Subscribed" : "Subscribe"}
            </button>
          </div>

          {/* 🎛 Tugmalar */}
          <div className="flex items-center gap-[15px] mt-6 flex-wrap">
            <button
              onClick={handleLike}
              className="flex items-center gap-[6px] px-[16px] py-[8px] rounded-full text-[18px] bg-[#ffffff1a] hover:bg-[#ffffff33]"
            >
              {liked ? <AiFillLike /> : <AiOutlineLike />} Like
            </button>

            <button
              onClick={handleDislike}
              className="flex items-center gap-[6px] px-[16px] py-[8px] rounded-full text-[18px] bg-[#ffffff1a] hover:bg-[#ffffff33]"
            >
              {disliked ? <AiFillDislike /> : <AiOutlineDislike />} Dislike
            </button>

            <button
              onClick={() =>
                navigator.share?.({ title: video.title, url: window.location.href })
              }
              className="flex items-center gap-[6px] px-[16px] py-[8px] rounded-full text-[18px] bg-[#ffffff1a] hover:bg-[#ffffff33]"
            >
              <FaShare /> Share
            </button>

            <button
              onClick={handleSave}
              className="flex items-center gap-[6px] px-[16px] py-[8px] rounded-full text-[18px] bg-[#ffffff1a] hover:bg-[#ffffff33]"
            >
              {saved ? <FaBookmark /> : <FaRegBookmark />}{" "}
              {saved ? "Saved" : "Save"}
            </button>
          </div>
        </div>

        {/* ⚽️ O‘ng tomon — Boshqa sport videolar */}
        <div className="w-[420px] h-[calc(100vh-120px)] bg-[#181818] rounded-xl overflow-y-auto p-4">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FaFootballBall className="text-green-500" /> Boshqa sport videolar
          </h2>
          <div className="flex flex-col gap-4">
            {sportsList
              .filter((s) => s.id !== video.id)
              .slice(0, 8)
              .map((s) => (
                <div
                  key={s.id}
                  onClick={() => navigate(`/sports/${s.id}`)}
                  className="flex gap-3 cursor-pointer hover:bg-[#222] p-2 rounded-lg transition"
                >
                  <img
                    src={s.thumbnail}
                    alt={s.title}
                    className="w-[160px] h-[95px] object-cover rounded-lg"
                  />
                  <div className="flex flex-col justify-between">
                    <h3 className="text-white text-sm font-semibold line-clamp-2">
                      {s.title}
                    </h3>
                    <p className="text-gray-400 text-xs">{s.channel}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SportsPlayer;
