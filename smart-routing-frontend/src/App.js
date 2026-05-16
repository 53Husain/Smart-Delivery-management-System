import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  // =========================
  // LOGIN STATES
  // =========================

  const [isLogin, setIsLogin] = useState(true);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loggedIn, setLoggedIn] = useState(false);

  const [role, setRole] = useState("");

  // =========================
  // ORDER STATES
  // =========================

  const [customerName, setCustomerName] = useState("");
  const [pickup, setPickup] = useState("");
  const [dropLocation, setDropLocation] = useState("");

  const [orders, setOrders] = useState([]);

  const API = "http://localhost:8080/api";

  // =========================
  // FETCH ORDERS
  // =========================

  useEffect(() => {

    if (loggedIn) {

      fetchOrders();
    }

  }, [loggedIn]);

  const fetchOrders = async () => {

    try {

      let response;

      // ADMIN -> ALL ORDERS
      if (role === "ADMIN") {

        response = await axios.get(API + "/orders");
      }

      // USER -> ONLY OWN ORDERS
      else {

        response = await axios.get(
          API + "/orders/user/" + username
        );
      }

      setOrders(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  // =========================
  // REGISTER
  // =========================

  const register = async () => {

    try {

      await axios.post(API + "/auth/register", {
        username,
        password
      });

      alert("Registration Successful");

    } catch (error) {

      console.log(error);

      alert("Registration Failed");
    }
  };

  // =========================
  // LOGIN
  // =========================

  const login = async () => {

    try {

      // ADMIN LOGIN
      if (
        username === "admin" &&
        password === "admin123"
      ) {

        setRole("ADMIN");

        setLoggedIn(true);

        alert("Admin Login Successful");

        return;
      }

      // USER LOGIN
      await axios.post(API + "/auth/login", {
        username,
        password
      });

      setRole("USER");

      setLoggedIn(true);

      alert("User Login Successful");

    } catch (error) {

      console.log(error);

      alert("Login Failed");
    }
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {

    setLoggedIn(false);

    setUsername("");
    setPassword("");

    setRole("");

    setOrders([]);
  };

  // =========================
  // CREATE ORDER
  // =========================

  const createOrder = async () => {

    try {

      const orderData = {

        customerName,
        pickup,
        dropLocation,
        username
      };

      await axios.post(API + "/orders", orderData);

      alert("Order Created");

      setCustomerName("");
      setPickup("");
      setDropLocation("");

      fetchOrders();

    } catch (error) {

      console.log(error);

      alert("Error creating order");
    }
  };

  // =========================
  // UPDATE STATUS
  // =========================

  const updateStatus = async (id, status) => {

    try {

      await axios.put(
        API + "/orders/" + id + "/status?status=" + status
      );

      fetchOrders();

    } catch (error) {

      console.log(error);
    }
  };

  // =========================
  // DELETE ORDER
  // =========================

  const deleteOrder = async (id) => {

    try {

      await axios.delete(API + "/orders/" + id);

      alert("Order Deleted");

      fetchOrders();

    } catch (error) {

      console.log(error);
    }
  };

  // =========================
  // DASHBOARD COUNTS
  // =========================

  const totalOrders = orders.length;

  const pendingOrders =
    orders.filter(order =>
      order.status === "PENDING" ||
      order.status === "Pending"
    ).length;

  const assignedOrders =
    orders.filter(order =>
      order.status === "ASSIGNED"
    ).length;

  const deliveredOrders =
    orders.filter(order =>
      order.status === "DELIVERED" ||
      order.status === "Delivered"
    ).length;

  // =========================
  // LOGIN PAGE
  // =========================

  if (!loggedIn) {

    return (

      <div
        style={{
          padding: "30px",
          fontFamily: "Arial"
        }}
      >

        <h1>Smart Delivery System</h1>

        <div
          style={{
            border: "1px solid gray",
            padding: "20px",
            borderRadius: "10px",
            width: "300px"
          }}
        >

          <h2>

            {
              isLogin
                ? "Login"
                : "Register"
            }

          </h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

          <br /><br />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <br /><br />

          {

            isLogin

              ?

              <button onClick={login}>
                Login
              </button>

              :

              <button onClick={register}>
                Register
              </button>
          }

          <br /><br />

          <button
            onClick={() =>
              setIsLogin(!isLogin)
            }
          >

            {
              isLogin
                ? "Create New Account"
                : "Already have account?"
            }

          </button>

          <p style={{ marginTop: "20px" }}>
            <b>Admin Login:</b><br />
            Username: admin<br />
            Password: admin123
          </p>

        </div>

      </div>
    );
  }

  // =========================
  // MAIN APP
  // =========================

  return (

    <div
      style={{
        padding: "20px",
        fontFamily: "Arial"
      }}
    >

      <h1>Smart Delivery System</h1>

      <h3>
        Logged in as:
        {" "}
        {username}
        {" "}
        ({role})
      </h3>

      <button onClick={logout}>
        Logout
      </button>

      <hr />

      {/* ADMIN DASHBOARD */}

      {

        role === "ADMIN" && (

          <>
            <h2>Admin Dashboard</h2>

            <div
              style={{
                display: "flex",
                gap: "20px",
                marginBottom: "30px",
                flexWrap: "wrap"
              }}
            >

              <div style={cardStyle}>
                <h3>Total Orders</h3>
                <h1>{totalOrders}</h1>
              </div>

              <div style={cardStyle}>
                <h3>Pending</h3>
                <h1>{pendingOrders}</h1>
              </div>

              <div style={cardStyle}>
                <h3>Assigned</h3>
                <h1>{assignedOrders}</h1>
              </div>

              <div style={cardStyle}>
                <h3>Delivered</h3>
                <h1>{deliveredOrders}</h1>
              </div>

            </div>
          </>
        )
      }

      {/* CREATE ORDER */}

      {

        role === "USER" && (

          <>
            <h2>Create Order</h2>

            <input
              type="text"
              placeholder="Customer Name"
              value={customerName}
              onChange={(e) =>
                setCustomerName(e.target.value)
              }
            />

            <br /><br />

            <input
              type="text"
              placeholder="Pickup"
              value={pickup}
              onChange={(e) =>
                setPickup(e.target.value)
              }
            />

            <br /><br />

            <input
              type="text"
              placeholder="Drop"
              value={dropLocation}
              onChange={(e) =>
                setDropLocation(e.target.value)
              }
            />

            <br /><br />

            <button onClick={createOrder}>
              Create Order
            </button>

            <hr />
          </>
        )
      }

      {/* ORDERS */}

      <h2>

        {
          role === "ADMIN"
            ? "All Orders"
            : "My Orders"
        }

      </h2>

      {

        orders.map((order) => (

          <div
            key={order.id}
            style={{
              border: "1px solid black",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "10px"
            }}
          >

            <p>
              <b>Customer:</b>
              {" "}
              {order.customerName}
            </p>

            <p>
              <b>Pickup:</b>
              {" "}
              {order.pickup}
            </p>

            <p>
              <b>Drop:</b>
              {" "}
              {order.dropLocation}
            </p>

            <p>
              <b>Status:</b>
              {" "}
              {order.status}
            </p>

            <p>
              <b>User:</b>
              {" "}
              {order.username}
            </p>

            <p>
              <b>Driver:</b>

              {

                order.driver
                  ? order.driver.name
                  : " Not Assigned"
              }

            </p>

            {

              role === "ADMIN" && (

                <>
                  <button
                    onClick={() =>
                      updateStatus(order.id, "PENDING")
                    }
                  >
                    Pending
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(order.id, "ASSIGNED")
                    }
                    style={{ marginLeft: "10px" }}
                  >
                    Assigned
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(order.id, "DELIVERED")
                    }
                    style={{ marginLeft: "10px" }}
                  >
                    Delivered
                  </button>

                  <button
                    onClick={() =>
                      deleteOrder(order.id)
                    }
                    style={{
                      marginLeft: "10px",
                      backgroundColor: "red",
                      color: "white"
                    }}
                  >
                    Delete
                  </button>
                </>
              )
            }

          </div>
        ))
      }

    </div>
  );
}

// =========================
// CARD STYLE
// =========================

const cardStyle = {

  border: "1px solid gray",
  borderRadius: "10px",
  padding: "20px",
  width: "200px",
  textAlign: "center",
  boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
};

export default App;