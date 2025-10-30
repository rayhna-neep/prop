import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import PlayersList from "./PlayersList";

function App() {
  return (
    <div
      style={{
        backgroundColor: "#ADD8E6", 
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        padding: "20px",
      }}
    >
      <h1
        style={{
          color: "black",
          marginBottom: "20px",
        }}
      >
         Star Players 
      </h1>
      <PlayersList />
    </div>
  );
}

export default App;
