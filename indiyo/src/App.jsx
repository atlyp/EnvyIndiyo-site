import { Route, Routes } from "react-router";
import "./App.css";
import { Navbar } from "./Components/Navbar";
import { Shopping } from "./Pages/Shopping";
import { Home } from "./Pages/Home";
import { Archive } from "./Pages/Archive";
import { SignUp } from "./Pages/SignUp";
import { Card } from "./Components/Card";

function App() {
  return (
    <>
      <div className="main-container">
        <div className="h-screen w-screen">
          <div className="mainBg bg-center overflow-y-auto  h-full  bg-[url(/ap1_mobile.jpg)]  md:bg-[url(/artistPics/b&wIndio.jpeg)] md:">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shopping" element={<Shopping />} />
              <Route path="/archive" element={<Archive />} />
              <Route path="/signup" element={<SignUp />} />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
