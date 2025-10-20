import { SiYoutubeshorts } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Main = ({ videos, shorts, searchTerm }) => {
  const navigate = useNavigate();


  const filteredVideos = videos.filter((video) =>
    video.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredShorts = shorts.filter((short) =>
    short.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const results = [...filteredVideos, ...filteredShorts];


  const [step, setStep] = useState(1);

  useEffect(() => {
    if (step < 5) {
      const timer = setTimeout(() => {
        setStep((prev) => prev + 1);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [step]);


  const getVideoEmbedUrl = (url) => {
    let videoId = "";
    if (url.includes("watch?v=")) {
      videoId = url.split("v=")[1].split("&")[0];
    } else if (url.includes("/shorts/")) {
      videoId = url.split("/shorts/")[1].split("?")[0];
    }
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&showinfo=0`;
  };


  const VideoSection = ({ title, items, type }) => {
    const [hoveredId, setHoveredId] = useState(null);

    return (
      <div className="my-10">
        {type === "shorts" && (
          <h1 className="text-2xl text-white flex gap-2 items-center mb-5">
            <SiYoutubeshorts className="text-red-600" /> {title}
          </h1>
        )}
        <div className="flex gap-6 flex-wrap">
          {items.map((v) => (
            <div
              key={v.id}
              className={`${
                type === "shorts" ? "w-[320px]" : "w-[550px] h-[400px]"
              } bg-[#181818] rounded-lg overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform`}
              onClick={() => navigate(`/videos/${v.id}`)}
              onMouseEnter={() => setHoveredId(v.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative">
                {hoveredId === v.id ? (
                  <iframe
                    src={getVideoEmbedUrl(v.url)}
                    title={v.title}
                    allow="autoplay; encrypted-media"
                    className={`w-full ${
                      type === "shorts" ? "h-[500px]" : "h-[300px]"
                    } object-cover rounded-t-lg`}
                  />
                ) : (
                  <img
                    src={v.thumbnail}
                    alt={v.title}
                    className={`w-full ${
                      type === "shorts" ? "h-[600px]" : "h-[300px]"
                    } object-cover rounded-t-lg`}
                  />
                )}
                <span className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1 rounded">
                  {v.duration}
                </span>
              </div>

              <div className="p-2 mt-[10px]">
                <h2 className="text-lg text-white font-semibold line-clamp-2">
                  {v.title}
                </h2>
                <p className="text-xs text-gray-400">{v.channel}</p>
                <p className="text-xs text-gray-400">
                  {v.views} views · {v.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // 📌 Loader
  const Loader = ({ color }) => (
    <div className="flex items-center justify-center py-10">
      <div
        className={`w-14 h-14 border-4 ${color} border-t-transparent rounded-full animate-spin`}
      ></div>
    </div>
  );


  if (searchTerm.trim() !== "") {
    return (
      <div className="flex-1 px-10 h-[calc(100vh-80px)] overflow-y-auto">
        <div className="w-[100%] grid grid-cols-3 gap-6 pt-[50px] bg-[#0F0F0F] text-white mx-auto">
          {results.length > 0 ? (
            results.map((video) => (
              <div
                key={video.id}
                className="w-[570px] h-[400px] bg-[#181818] rounded-lg overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer"
                onClick={() => navigate(`/videos/${video.id}`)}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-[300px] object-cover rounded-t-lg"
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/600x300?text=No+Image")
                  }
                />
                <div className="p-3">
                  <h3 className="text-lg font-semibold">{video.title}</h3>
                  <p className="text-sm text-gray-400">{video.channel}</p>
                  <p className="text-sm text-gray-400">
                    {video.views} views · {video.date}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-400 col-span-2">Hech narsa topilmadi 😢</p>
          )}
        </div>
      </div>
    );
  }


  return (
    <div className="flex-1 px-10 h-[calc(100vh-80px)] overflow-y-auto">
      {step === 1 ? (
        <Loader color="border-blue-500" />
      ) : (
        <>
          <VideoSection title="Recommended" items={videos.slice(0, 6)} type="videos" />
          <VideoSection title="Trending Shorts" items={shorts.slice(0, 5)} type="shorts" />
          <VideoSection title="Latest Uploads" items={videos.slice(6, 12)} type="videos" />
        </>
      )}

      {step === 2 ? (
        <Loader color="border-red-500" />
      ) : (
        step > 2 && (
          <>
            <VideoSection title="Funny Shorts" items={shorts.slice(4, 9)} type="shorts" />
            <VideoSection title="More Videos For You" items={videos.slice(12, 21)} type="videos" />
          </>
        )
      )}

      {step === 3 ? (
        <Loader color="border-green-500" />
      ) : (
        step > 3 && (
          <>
            <VideoSection title="Next Shorts" items={shorts.slice(10, 15)} type="shorts" />
            <VideoSection title="Discover More" items={videos.slice(21, 30)} type="videos" />
          </>
        )
      )}

      {step === 4 ? (
        <Loader color="border-purple-500" />
      ) : (
        step > 4 && (
          <>
            <VideoSection title="Extra Shorts" items={shorts.slice(16, 21)} type="shorts" />
            <VideoSection title="Fresh Videos" items={videos.slice(31, 40)} type="videos" />
          </>
        )
      )}
    </div>
  );
};

export default Main;
