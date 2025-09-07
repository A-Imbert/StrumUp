import { useState, useRef, useEffect } from "react";
import "../styles/Learn/LearningSection.css"
import { TbArrowForwardUp } from "react-icons/tb";
import { TbCheck } from "react-icons/tb";

function LearningSection (props){

    const [currentChordPosition, setCurrentChordPosition] = useState(0);
    const chordImagePath = `/src/assets/chords/${props.chords[currentChordPosition]}_Chord.svg`;
    const audioRef = useRef(null);

    // Function to play chord audio
    function playChordAudio(chordName) {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
        
        const audioPath = `/src/assets/chords/Audio/${chordName}_Chord.mp3`;
        audioRef.current = new Audio(audioPath);
        audioRef.current.play().catch(error => {
            console.error("Error playing audio:", error);
        });
    }

    // Play audio when chord changes
    useEffect(() => {
        const chordName = props.chords[currentChordPosition];
        playChordAudio(chordName);
    }, [currentChordPosition, props.chords]);

    // Cleanup audio on unmount
    useEffect(() => {
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    function nextChord(){
        if(currentChordPosition != props.chords.length - 1){
            setCurrentChordPosition(prev => prev + 1);
        }
        else{
            setCurrentChordPosition(0);
            props.resumeGame();
        }
    }
    function prevChord(){
        if(currentChordPosition != 0){
            setCurrentChordPosition(prev => prev - 1);
        }
    }
    return (
        <div className="learning-container">
            <p className="chord-name">{props.chords[currentChordPosition]}</p>
            <div className="current-chord-container">
                <img src={chordImagePath} alt="An SVG image" width="500" className="chord-image"/>
            </div>
            <div className="buttons-container">
                <button className={`back-button ${currentChordPosition === 0 ? "first-option" : ""}`} onClick={prevChord}>
                    <TbArrowForwardUp 
                        className= "backwards-icon"
                    />
                </button>
                <button className={`forward-button`} onClick={nextChord}>
                    {currentChordPosition === props.chords.length - 1 
                    ? <TbCheck className={"forward-icon"} /> 
                    : <TbArrowForwardUp className={"forward-icon"} />
                    }
                    
                </button>
            </div>
        </div>
    )
}
export default LearningSection