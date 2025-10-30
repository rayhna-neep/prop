
import { Card } from "react-bootstrap";

function Player({ name ="Unknown Player", team= "Free Agent", nationality ="Unknown", jerseyNumber= 0, age= "N/A", image="/ball.avif" }) {

  return (
    <Card style={{ width: "18rem" }} className="shadow m-3 text-center">
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        style={{
          height: "250px",
          objectFit: "cover",
          borderTopLeftRadius: "10px",
          borderTopRightRadius: "10px",
        }}
      />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey #:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}


export default Player;

