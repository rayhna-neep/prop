import Player from "./Player";
import players from "./players";

function PlayersList() {
  return (
    <div
      className="d-flex flex-wrap justify-content-center align-items-start"
      style={{
        backgroundColor: "#ADD8E6", // baby blue
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </div>
  );
}

export default PlayersList;
