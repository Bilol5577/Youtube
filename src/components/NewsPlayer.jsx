import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from "../data.json";
import {
  AiOutlineLike,
  AiFillLike,
  AiOutlineDislike,
  AiFillDislike,
} from "react-icons/ai";
import { FaShare, FaRegBookmark, FaBookmark, FaNewspaper } from "react-icons/fa";

const NewsPlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [newsList, setNewsList] = useState([]);
  const [article, setArticle] = useState(null);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const all = data.news || [];
    const found = all.find((n) => n.id.toString() === id);
    setNewsList(all);
    setArticle(found);

    if (!found) return;

    const likedList = JSON.parse(localStorage.getItem("likedNews")) || [];
    setLiked(likedList.some((v) => v.id === found.id));

    const savedList = JSON.parse(localStorage.getItem("savedNews")) || [];
    setSaved(savedList.some((v) => v.id === found.id));

    const subs = JSON.parse(localStorage.getItem("subscribedNewsChannels")) || [];
    setSubscribed(subs.some((v) => v.channel === found.channel));

    const history = JSON.parse(localStorage.getItem("newsHistory")) || [];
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
      localStorage.setItem("newsHistory", JSON.stringify(updated));
    }
  }, [id]);

  if (!article)
    return (
      <div className="text-white text-center p-10 text-2xl">
        Yangilik topilmadi 😢
      </div>
    );

  // ❤️ Like
  const handleLike = () => {
    const likedList = JSON.parse(localStorage.getItem("likedNews")) || [];
    const exists = likedList.find((v) => v.id === article.id);

    if (exists) {
      const updated = likedList.filter((v) => v.id !== article.id);
      localStorage.setItem("likedNews", JSON.stringify(updated));
      setLiked(false);
    } else {
      const updated = [
        {
          id: article.id,
          title: article.title,
          channel: article.channel,
          thumbnail: article.thumbnail,
        },
        ...likedList,
      ];
      localStorage.setItem("likedNews", JSON.stringify(updated));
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
    const savedList = JSON.parse(localStorage.getItem("savedNews")) || [];
    const exists = savedList.find((v) => v.id === article.id);

    if (exists) {
      const updated = savedList.filter((v) => v.id !== article.id);
      localStorage.setItem("savedNews", JSON.stringify(updated));
      setSaved(false);
    } else {
      const updated = [
        {
          id: article.id,
          title: article.title,
          thumbnail: article.thumbnail,
          channel: article.channel,
        },
        ...savedList,
      ];
      localStorage.setItem("savedNews", JSON.stringify(updated));
      setSaved(true);
    }
  };

  // 🔔 Subscribe
  const handleSubscribe = () => {
    const subs = JSON.parse(localStorage.getItem("subscribedNewsChannels")) || [];

    if (subscribed) {
      const updated = subs.filter((ch) => ch.channel !== article.channel);
      localStorage.setItem("subscribedNewsChannels", JSON.stringify(updated));
      setSubscribed(false);
    } else {
      const updated = [
        ...subs,
        { channel: article.channel, thumbnail: article.thumbnail },
      ];
      localStorage.setItem("subscribedNewsChannels", JSON.stringify(updated));
      setSubscribed(true);
    }
  };

  return (
    <div className="flex-1 px-10 h-[calc(100vh-80px)] overflow-y-auto bg-[#0F0F0F] text-white">
      <div className="flex gap-10 mt-10">
        {/* 📰 Chap tomon — Asosiy maqola */}
        <div className="flex-1">
          <img
            src={article.thumbnail}
            alt={article.title}
            className="w-full h-[750px] object-cover rounded-xl shadow-[0_0_80px_30px_rgba(255,255,255,0.1)]"
          />
          <h1 className="text-3xl font-bold mt-4">{article.title}</h1>
          <div className="flex items-center gap-[40px] mt-2">
            <p className="text-gray-400 text-lg">{article.channel}</p>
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
                navigator.share?.({ title: article.title, url: window.location.href })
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

        {/* 🧾 O‘ng tomon — Boshqa yangiliklar */}
        <div className="w-[420px] h-[calc(100vh-120px)] bg-[#181818] rounded-xl overflow-y-auto p-4">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FaNewspaper className="text-red-500" /> Boshqa yangiliklar
          </h2>
          <div className="flex flex-col gap-4">
            {newsList
              .filter((n) => n.id !== article.id)
              .slice(0, 8)
              .map((n) => (
                <div
                  key={n.id}
                  onClick={() => navigate(`/news/${n.id}`)}
                  className="flex gap-3 cursor-pointer hover:bg-[#222] p-2 rounded-lg transition"
                >
                  <img
                    src={n.thumbnail}
                    alt={n.title}
                    className="w-[160px] h-[95px] object-cover rounded-lg"
                  />
                  <div className="flex flex-col justify-between">
                    <h3 className="text-white text-sm font-semibold line-clamp-2">
                      {n.title}
                    </h3>
                    <p className="text-gray-400 text-xs">{n.channel}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPlayer;
