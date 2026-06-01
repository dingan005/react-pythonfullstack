import axios from "axios"
import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

function Login() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const loginUser = () => {

    axios.post("http://127.0.0.1:8000/token/", {

      username,
      password

    })

    .then(response => {

      localStorage.setItem(
        "access_token",
        response.data.access
      )

      localStorage.setItem(
        "refresh_token",
        response.data.refresh
      )

      alert("Login Successful")

      navigate("/dashboard")

    })

    .catch(error => {

      console.log(error)

      alert("Invalid Credentials")

    })

  }

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          React + DRF Login
        </h1>

        <p style={styles.subheading}>
          JWT Authentication System
        </p>


        <input
          type="text"
          placeholder="Enter Username"
          style={styles.input}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          style={styles.input}
          onChange={(e) => setPassword(e.target.value)}
        />


        <button
          style={styles.button}
          onClick={loginUser}
        >
          Login
        </button>


        <p style={styles.text}>
          Don't have an account?
        </p>


        <Link to="/register" style={styles.link}>
          Create Account
        </Link>

      </div>

    </div>

  )
}


const styles = {

  container: {

    height: "100vh",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    background:
      "linear-gradient(to right, #141e30, #243b55)"

  },

  card: {

    width: "350px",

    background: "white",

    padding: "40px",

    borderRadius: "15px",

    boxShadow: "0px 0px 20px rgba(0,0,0,0.3)",

    textAlign: "center"

  },

  heading: {

    marginBottom: "10px",

    color: "#243b55"

  },

  subheading: {

    marginBottom: "30px",

    color: "gray"

  },

  input: {

    width: "100%",

    padding: "12px",

    marginBottom: "20px",

    borderRadius: "8px",

    border: "1px solid #ccc",

    fontSize: "16px",

    outline: "none"

  },

  button: {

    width: "100%",

    padding: "12px",

    background: "#243b55",

    color: "white",

    border: "none",

    borderRadius: "8px",

    fontSize: "16px",

    cursor: "pointer",

    marginBottom: "20px"

  },

  text: {

    color: "gray"

  },

  link: {

    textDecoration: "none",

    color: "#243b55",

    fontWeight: "bold"

  }

}

export default Login