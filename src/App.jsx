import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import SignIn from "./pages/SignIn";
import Main from "./components/Main";
import Nav from "./components/Nav";
import Sidebar from "./components/Sidebar";
import Account from "./pages/Account";
import Videos from "./pages/Videos";
import Shorts from "./pages/Shorts";
import Music from "./pages/Music";
import MusicPlayer from "./components/MusicPlayer";
import Create from "./components/Create";
import data from "./data.json";
import Broadcasts from "./pages/Broadcasts";
import BroadcastPlayer from "./components/BroadcastPlayer";
import Games from "./pages/Games";
import GamePlayer from "./components/GamePlayer";
import News from "./pages/News";
import NewsDetails from "./components/NewsPlayer";
import Courses from "./pages/Courses";
import CoursesPlayer from "./components/CoursesPlayer";

// 🔹 Sidebar bilan layout
function LayoutWithSidebar({ children, searchTerm, setSearchTerm }) {
  return (
    <div className="w-full min-h-screen bg-[#0F0F0F] mx-auto pt-5">
      <Nav searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="w-full flex">
        <Sidebar />
        {children}
      </div>
    </div>
  );
}

// 🔹 Sidebar holda layout
function LayoutWithoutSidebar({ children, searchTerm, setSearchTerm }) {
  return (
    <div className="w-full min-h-screen bg-[#0F0F0F] mx-auto pt-5">
      <Nav searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="w-full">{children}</div>
    </div>
  );
}

function App() {
  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);
  const [music, setMusic] = useState([]);
  const [broadcasts, setBroadcasts] = useState([]);
  const [games, setGames] = useState([]);
  const [news, setNews] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [history, setHistory] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    setVideos(data.videos || []);
    setShorts(data.shorts || []);
    setMusic(data.music || []);
    setBroadcasts(data.broadcasts || []);
    setGames(data.games || []);
    setNews(data.news || []);
    setCourses(data.courses || []);

    // ✅ Tarixni olish
    const savedHistory = JSON.parse(localStorage.getItem("musicHistory")) || [];
    setHistory(savedHistory);
  }, []);

  // ✅ Tarixni saqlash
  useEffect(() => {
    localStorage.setItem("musicHistory", JSON.stringify(history));
  }, [history]);

  return (
    <Router>
      <Routes>
        {/* 🔹 Kirish sahifasi */}
        <Route path="/" element={<SignIn />} />

        {/* 🔹 Asosiy sahifa */}
        <Route
          path="/main"
          element={
            <LayoutWithSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <Main videos={videos} shorts={shorts} searchTerm={searchTerm} />
            </LayoutWithSidebar>
          }
        />

        {/* 🎵 Music sahifasi */}
        <Route
          path="/music"
          element={
            <LayoutWithSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <Music music={music} searchTerm={searchTerm} />
            </LayoutWithSidebar>
          }
        />
        <Route
          path="/music/:id"
          element={
            <LayoutWithoutSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <MusicPlayer
                music={music}
                setHistory={setHistory}
                history={history}
              />
            </LayoutWithoutSidebar>
          }
        />

        {/* 📺 Broadcast sahifasi */}
        <Route
          path="/broadcasts"
          element={
            <LayoutWithSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <Broadcasts broadcasts={broadcasts} searchTerm={searchTerm} />
            </LayoutWithSidebar>
          }
        />
        <Route
          path="/broadcasts/:id"
          element={
            <LayoutWithoutSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <BroadcastPlayer />
            </LayoutWithoutSidebar>
          }
        />

        {/* 🎮 Games sahifasi */}
        <Route
          path="/games"
          element={
            <LayoutWithSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <Games games={games} searchTerm={searchTerm} />
            </LayoutWithSidebar>
          }
        />
        <Route
          path="/games/:id"
          element={
            <LayoutWithoutSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <GamePlayer />
            </LayoutWithoutSidebar>
          }
        />

        {/* 📰 News sahifasi */}
        <Route
          path="/news"
          element={
            <LayoutWithSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <News news={news} searchTerm={searchTerm} />
            </LayoutWithSidebar>
          }
        />
        <Route
          path="/news/:id"
          element={
            <LayoutWithoutSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <NewsDetails />
            </LayoutWithoutSidebar>
          }
        />

        {/* 🎓 Courses sahifasi */}
      <Route
        path="/courses"
        element={
          <LayoutWithSidebar searchTerm={searchTerm} setSearchTerm={setSearchTerm}>
            <Courses courses={courses} searchTerm={searchTerm} />
          </LayoutWithSidebar>
        }
      />
      <Route
        path="/courses/:id"
        element={
          <LayoutWithoutSidebar searchTerm={searchTerm} setSearchTerm={setSearchTerm}>
            <CoursesPlayer courses={courses} />
          </LayoutWithoutSidebar>
        }
      />


        {/* ▶️ Video sahifasi */}
        <Route
          path="/videos/:id"
          element={
            <LayoutWithoutSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <Videos videos={videos} />
            </LayoutWithoutSidebar>
          }
        />

        {/* 🔹 Shorts sahifasi */}
        <Route
          path="/shorts"
          element={
            <LayoutWithSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <Shorts shorts={shorts} />
            </LayoutWithSidebar>
          }
        />

        {/* 👤 Account sahifasi */}
        <Route
          path="/account"
          element={
            <LayoutWithSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <Account history={history} />
            </LayoutWithSidebar>
          }
        />

        {/* ➕ Create sahifasi */}
        <Route
          path="/create"
          element={
            <LayoutWithoutSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <Create />
            </LayoutWithoutSidebar>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
