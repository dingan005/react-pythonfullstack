import axios from "axios"
import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

function Register() {

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const registerUser = () => {

    axios.post("http://127.0.0.1:8000/register/", {

      username,
      email,
      password

    })

    .then(response => {

      console.log(response.data)

      alert("Registration Successful")

      navigate("/")

    })

    .catch(error => {

      console.log(error)

      alert("Registration Failed")

    })

  }

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          Create Account
        </h1>

        <p style={styles.subheading}>
          React + DRF Registration System
        </p>


        <input
          type="text"
          placeholder="Enter Username"
          style={styles.input}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          style={styles.input}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          style={styles.input}
          onChange={(e) => setPassword(e.target.value)}
        />


        <button
          style={styles.button}
          onClick={registerUser}
        >
          Register
        </button>


        <p style={styles.text}>
          Already have an account?
        </p>


        <Link to="/" style={styles.link}>
          Login Here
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
      "linear-gradient(to right, #0f2027, #203a43, #2c5364)"

  },

  card: {

    width: "380px",

    background: "white",

    padding: "40px",

    borderRadius: "15px",

    boxShadow: "0px 0px 20px rgba(0,0,0,0.3)",

    textAlign: "center"

  },

  heading: {

    marginBottom: "10px",

    color: "#2c5364"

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

    outline: "none",

    boxSizing: "border-box"

  },

  button: {

    width: "100%",

    padding: "12px",

    background: "#2c5364",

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

    color: "#2c5364",

    fontWeight: "bold"

  }

}

export default Register