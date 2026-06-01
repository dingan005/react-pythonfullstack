import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function Products() {

  const navigate = useNavigate()

  const token = localStorage.getItem("access_token")

  const [products, setProducts] = useState([])

  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [stock, setStock] = useState("")

  const [editId, setEditId] = useState(null)


  useEffect(() => {

    if (!token) {

      navigate("/")

    }

    getProducts()

  }, [])


  // GET PRODUCTS

  const getProducts = () => {

    axios.get("http://127.0.0.1:8000/products/", {

      headers: {

        Authorization: `Bearer ${token}`

      }

    })

    .then(response => {

      setProducts(response.data)

    })

    .catch(error => {

      console.log(error)

    })

  }


  // ADD PRODUCT

  const addProduct = () => {

    axios.post(
      "http://127.0.0.1:8000/products/",
      {
        name,
        price,
        stock
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    .then(response => {

      getProducts()

      setName("")
      setPrice("")
      setStock("")

    })

    .catch(error => {

      console.log(error)

    })

  }


  // DELETE PRODUCT

  const deleteProduct = (id) => {

    axios.delete(`http://127.0.0.1:8000/products/${id}/`, {

      headers: {

        Authorization: `Bearer ${token}`

      }

    })

    .then(response => {

      getProducts()

    })

    .catch(error => {

      console.log(error)

    })

  }


  // UPDATE PRODUCT

  const updateProduct = () => {

    axios.put(
      `http://127.0.0.1:8000/products/${editId}/`,
      {
        name,
        price,
        stock
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    .then(response => {

      getProducts()

      setEditId(null)

      setName("")
      setPrice("")
      setStock("")

    })

    .catch(error => {

      console.log(error)

    })

  }


  // LOGOUT

  const logoutUser = () => {

    localStorage.removeItem("access_token")

    localStorage.removeItem("refresh_token")

    navigate("/")

  }


  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          Product Management
        </h1>


        {/* FORM */}

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          style={styles.input}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          style={styles.input}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Stock"
          value={stock}
          style={styles.input}
          onChange={(e) => setStock(e.target.value)}
        />


        {
          editId ?

          <button
            style={styles.updateButton}
            onClick={updateProduct}
          >
            Update Product
          </button>

          :

          <button
            style={styles.addButton}
            onClick={addProduct}
          >
            Add Product
          </button>
        }


        <hr style={styles.hr} />


        {/* PRODUCT LIST */}

        {
          products.map(product => (

            <div
              key={product.id}
              style={styles.productCard}
            >

              <h2>{product.name}</h2>

              <p>💰 Price: ₹{product.price}</p>

              <p>📦 Stock: {product.stock}</p>


              <div style={styles.buttonContainer}>

                <button
                  style={styles.editButton}
                  onClick={() => {

                    setEditId(product.id)

                    setName(product.name)

                    setPrice(product.price)

                    setStock(product.stock)

                  }}
                >
                  Edit
                </button>


                <button
                  style={styles.deleteButton}
                  onClick={() => deleteProduct(product.id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))
        }


        <button
          style={styles.logoutButton}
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

    minHeight: "100vh",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    background:
      "linear-gradient(to right, #232526, #414345)",

    padding: "30px"

  },

  card: {

    width: "500px",

    background: "white",

    padding: "40px",

    borderRadius: "15px",

    boxShadow: "0px 0px 20px rgba(0,0,0,0.3)"

  },

  heading: {

    textAlign: "center",

    marginBottom: "30px",

    color: "#232526"

  },

  input: {

    width: "100%",

    padding: "12px",

    marginBottom: "20px",

    borderRadius: "8px",

    border: "1px solid #ccc",

    fontSize: "16px",

    boxSizing: "border-box"

  },

  addButton: {

    width: "100%",

    padding: "12px",

    background: "#27ae60",

    color: "white",

    border: "none",

    borderRadius: "8px",

    fontSize: "16px",

    cursor: "pointer"

  },

  updateButton: {

    width: "100%",

    padding: "12px",

    background: "#f39c12",

    color: "white",

    border: "none",

    borderRadius: "8px",

    fontSize: "16px",

    cursor: "pointer"

  },

  hr: {

    margin: "30px 0"

  },

  productCard: {

    background: "#f4f4f4",

    padding: "20px",

    borderRadius: "10px",

    marginBottom: "20px"

  },

  buttonContainer: {

    display: "flex",

    gap: "10px",

    marginTop: "15px"

  },

  editButton: {

    flex: 1,

    padding: "10px",

    background: "#2980b9",

    color: "white",

    border: "none",

    borderRadius: "6px",

    cursor: "pointer"

  },

  deleteButton: {

    flex: 1,

    padding: "10px",

    background: "#c0392b",

    color: "white",

    border: "none",

    borderRadius: "6px",

    cursor: "pointer"

  },

  logoutButton: {

    width: "100%",

    padding: "12px",

    background: "#000",

    color: "white",

    border: "none",

    borderRadius: "8px",

    marginTop: "20px",

    cursor: "pointer"

  }

}

export default Products