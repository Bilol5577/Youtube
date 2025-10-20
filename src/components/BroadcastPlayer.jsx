import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from "../data.json";
import {
  AiOutlineLike,
  AiFillLike,
  AiOutlineDislike,
  AiFillDislike,
} from "react-icons/ai";
import { FaShare, FaRegBookmark, FaBookmark, FaTv } from "react-icons/fa";

const BroadcastPlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [broadcastList, setBroadcastList] = useState([]);
  const [broadcast, setBroadcast] = useState(null);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const all = data.broadcasts || [];
    const found = all.find((b) => b.id.toString() === id);
    setBroadcastList(all);
    setBroadcast(found);

    if (!found) return;

    // 💾 Like/Save/Subscribe holatini yuklash
    const likedList = JSON.parse(localStorage.getItem("likedBroadcasts")) || [];
    setLiked(likedList.some((v) => v.id === found.id));

    const savedList = JSON.parse(localStorage.getItem("savedBroadcasts")) || [];
    setSaved(savedList.some((v) => v.id === found.id));

    const subs = JSON.parse(localStorage.getItem("subscribedChannels")) || [];
    setSubscribed(subs.some((v) => v.channel === found.channel));

    // 📜 History
    const history = JSON.parse(localStorage.getItem("broadcastHistory")) || [];
    if (!history.some((v) => v.id === found.id)) {
      const updated = [
        {
          id: found.id,
          title: found.title,
          thumbnail: found.thumbnail,
          channel: found.channel,
          url: found.url,
        },
        ...history,
      ];
      localStorage.setItem("broadcastHistory", JSON.stringify(updated));
    }
  }, [id]);

  if (!broadcast)
    return (
      <div className="text-white text-center p-10 text-2xl">
        Efir topilmadi 😢
      </div>
    );

  // 🎥 YouTube embed link
  const getEmbed = (url) =>
    url.replace("watch?v=", "embed/") +
    "?autoplay=1&mute=1&loop=1&playlist=" +
    url.split("v=")[1];

  // ❤️ Like
  const handleLike = () => {
    const likedList = JSON.parse(localStorage.getItem("likedBroadcasts")) || [];
    const exists = likedList.find((v) => v.id === broadcast.id);

    if (exists) {
      const updated = likedList.filter((v) => v.id !== broadcast.id);
      localStorage.setItem("likedBroadcasts", JSON.stringify(updated));
      setLiked(false);
    } else {
      const updated = [
        { id: broadcast.id, title: broadcast.title, channel: broadcast.channel, thumbnail: broadcast.thumbnail, url: broadcast.url },
        ...likedList,
      ];
      localStorage.setItem("likedBroadcasts", JSON.stringify(updated));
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
    const savedList = JSON.parse(localStorage.getItem("savedBroadcasts")) || [];
    const exists = savedList.find((v) => v.id === broadcast.id);

    if (exists) {
      const updated = savedList.filter((v) => v.id !== broadcast.id);
      localStorage.setItem("savedBroadcasts", JSON.stringify(updated));
      setSaved(false);
    } else {
      const updated = [
        { id: broadcast.id, title: broadcast.title, thumbnail: broadcast.thumbnail, channel: broadcast.channel, url: broadcast.url },
        ...savedList,
      ];
      localStorage.setItem("savedBroadcasts", JSON.stringify(updated));
      setSaved(true);
    }
  };

  // 🔔 Subscribe
  const handleSubscribe = () => {
    const subs = JSON.parse(localStorage.getItem("subscribedChannels")) || [];

    if (subscribed) {
      const updated = subs.filter((ch) => ch.channel !== broadcast.channel);
      localStorage.setItem("subscribedChannels", JSON.stringify(updated));
      setSubscribed(false);
    } else {
      const updated = [...subs, { channel: broadcast.channel, thumbnail: broadcast.thumbnail }];
      localStorage.setItem("subscribedChannels", JSON.stringify(updated));
      setSubscribed(true);
    }
  };

  return (
    <div className="flex-1 px-10 h-[calc(100vh-80px)] overflow-y-auto bg-[#0F0F0F] text-white">
      <div className="flex gap-10 mt-10">
        {/* 🎬 Chap tomon — Asosiy player */}
        <div className="flex-1">
          <iframe
            src={getEmbed(broadcast.url)}
            title={broadcast.title}
            className="w-full h-[750px] rounded-lg shadow-[0_0_100px_50px_rgba(255,180,180,0.25)]"
            allow="autoplay; encrypted-media"
          />
          <h1 className="text-3xl font-bold mt-4">{broadcast.title}</h1>
          <div className="flex items-center gap-[40px] mt-2">
            <p className="text-gray-400 text-lg">{broadcast.channel}</p>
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
                navigator.share?.({ title: broadcast.title, url: broadcast.url })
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

        {/* 📺 O‘ng tomon — Boshqa efirlar */}
        <div className="w-[420px] h-[calc(100vh-120px)] bg-[#181818] rounded-xl overflow-y-auto p-4">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FaTv className="text-red-500" /> Boshqa efirlar
          </h2>
          <div className="flex flex-col gap-4">
            {broadcastList
              .filter((b) => b.id !== broadcast.id)
              .slice(0, 8)
              .map((b) => (
                <div
                  key={b.id}
                  onClick={() => navigate(`/broadcasts/${b.id}`)}
                  className="flex gap-3 cursor-pointer hover:bg-[#222] p-2 rounded-lg transition"
                >
                  <img
                    src={b.thumbnail}
                    alt={b.title}
                    className="w-[160px] h-[95px] object-cover rounded-lg"
                  />
                  <div className="flex flex-col justify-between">
                    <h3 className="text-white text-sm font-semibold line-clamp-2">
                      {b.title}
                    </h3>
                    <p className="text-gray-400 text-xs">{b.channel}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BroadcastPlayer;
