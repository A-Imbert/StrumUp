import "../styles/NavBar.css"
import { useNavigate } from "react-router-dom";
import { ACCESS_TOKEN } from "../constants";
function NavBar(){
    const navigate = useNavigate();
    const home = () =>{
        navigate(`/`)
    }
    const learn = () =>{
        navigate(`/learn`)
    }
    const login = () => {
        navigate(`/login`)
    }
    const register = () => {
        navigate(`/register`)
    }
    function Logout(){
        console.log('Logging out');
        localStorage.removeItem(ACCESS_TOKEN);
        localStorage.removeItem('refresh');
        navigate('/login');
    }
    function isLoggedIn() {
        const token = localStorage.getItem(ACCESS_TOKEN);
        return token;
    }
    return(
        <nav>
            <img onClick={home} src= "/src/assets/StrumUpLogo.svg" className="logo"/>
            {isLoggedIn() ? (
                <div className="nav-buttons-containers">
                    <button onClick={learn} className="nav-button">Learn</button>
                    <button onClick={Logout} className="nav-button">Logout</button>
                </div>
            ) : (
                <div className="nav-buttons-containers">
                    <button onClick={login} className="nav-button">Log In</button>
                    <button onClick={register} className="nav-button">Sign Up</button>
                </div>
            )}
        </nav>
    )
}
export default NavBar;
