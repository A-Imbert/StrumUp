import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import '../styles/Learn/ChordContainer.css';
import { NavigationType } from "react-router-dom";
import { MdOutlineSportsScore } from "react-icons/md";
function ChordContainer(props) {
const navigate = useNavigate();
  let starsEarned = 0;
  if(props.topScore >= 40) starsEarned = 5;
  else if(props.topScore >= 30) starsEarned = 4;
  else if(props.topScore >= 20) starsEarned = 3;
  else if(props.topScore >= 10) starsEarned = 2;
  else if(props.topScore >= 5) starsEarned = 1;
  const stars = Array.from({ length: 5 }, (_, index) => (
      <FaStar key={index} className={index < starsEarned ? "filled-star-2" : "empty-star-2"} />
  ));

  const sendToGame = () =>{
    navigate(`/game/${props.type}/${props.gameNumber}/${props.gameId}`);
  }
  return (
    <div className="chord-container" onClick = {sendToGame} style = {{cursor: "pointer"}}>
        <div className="chord-header">
            <h3 className="game-title">{props.title}</h3>
            <div className="stars-container-2">
              {stars}
            </div>
        </div>
        <div className="chord-body">
          <div className="chords-list">
            {props.chords.map((note, index) => (
              <div>
                {note}
                {index != props.chords.length - 1 && ','}
              </div>
            ))}
          </div>
          <div className="scores">
            {props.topScore}
            <MdOutlineSportsScore />
          </div>
        </div>

    </div>
  );
}
export default ChordContainer;