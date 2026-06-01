import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, Link } from "react-router-dom"

function Dashboard() {

  const [message, setMessage] = useState("")

  const [user, setUser] = useState("")

  const navigate = useNavigate()

  const token = localStorage.getItem("access_token")


  useEffect(() => {

    if (!token) {

      navigate("/")

    }

    axios.get("http://127.0.0.1:8000/dashboard/", {

      headers: {

        Authorization: `Bearer ${token}`

      }

    })

    .then(response => {

      console.log(response.data)

      setMessage(response.data.message)

      setUser(response.data.user)

    })

    .catch(error => {

      console.log(error)

      navigate("/")

    })

  }, [])


  const logoutUser = () => {

    localStorage.removeItem("access_token")

    localStorage.removeItem("refresh_token")

    navigate("/")

  }


  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          Dashboard
        </h1>

        <h2 style={styles.message}>
          {message}
        </h2>

        <h3 style={styles.user}>
          Welcome {user} 👋
        </h3>


        <Link to="/products" style={styles.link}>

          Go To Products

        </Link>


        <button
          style={styles.button}
          onClick={logoutUser}
        >
          Logout
        </button>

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
      "linear-gradient(to right, #1f4037, #99f2c8)"

  },

  card: {

    width: "400px",

    background: "white",

    padding: "40px",

    borderRadius: "15px",

    textAlign: "center",

    boxShadow: "0px 0px 20px rgba(0,0,0,0.3)"

  },

  heading: {

    color: "#1f4037",

    marginBottom: "20px"

  },

  message: {

    color: "#444",

    marginBottom: "10px"

  },

  user: {

    color: "#1f4037",

    marginBottom: "30px"

  },

  link: {

    display: "block",

    textDecoration: "none",

    background: "#1f4037",

    color: "white",

    padding: "12px",

    borderRadius: "8px",

    marginBottom: "20px",

    fontWeight: "bold"

  },

  button: {

    width: "100%",

    padding: "12px",

    background: "#e74c3c",

    color: "white",

    border: "none",

    borderRadius: "8px",

    fontSize: "16px",

    cursor: "pointer"

  }

}

export default Dashboard