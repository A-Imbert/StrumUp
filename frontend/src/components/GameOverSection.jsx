import { FaStar } from "react-icons/fa";
import "../styles/GameOver.css"
import { VscDebugRestart } from "react-icons/vsc";
import { AiFillHome } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
function GameOver(props){
    const navigate = useNavigate();
    let starsEarned = 0;
    if(props.score >= 40) starsEarned = 5;
    else if(props.score >= 30) starsEarned = 4;
    else if(props.score >= 20) starsEarned = 3;
    else if(props.score >= 10) starsEarned = 2;
    else if(props.score >= 5) starsEarned = 1;

    const stars = Array.from({ length: 5 }, (_, index) => (
        <FaStar key={index} className={index < starsEarned ? "filled-star" : "empty-star"} />
    ));
    return(
        <div className="game-over-container">
            <div className="stars-container">
                {stars}
            </div>
            <div className="current-score-container">
                <p className="current-score-label">
                    Current Score
                </p>
                <p className="current-score">{props.score}</p>

            </div>
            <div className="high-score-container">
                <p className="high-score-label">
                    High Score
                </p>
                <p className="current-high-score">
                    {props.score}
                </p>
            </div>
            <div className="buttons-contatiner">
                <button className="start-over" onClick={props.restartGame}>
                    <VscDebugRestart className="start-over-icon"/>
                </button>
                <button className="home" onClick={() => navigate("/learn")} >
                    <AiFillHome className="home-icon" />
                </button>
            </div>
        </div>
    );
}
export default GameOver