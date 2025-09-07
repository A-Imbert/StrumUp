import Form from "../components/Form"
import NavBar from "../components/NavBar"
function Register() {
    return (
        <>
        <NavBar />
        <Form route="/api/user/register/" method="register" />
        </>
    )
}

export default Register