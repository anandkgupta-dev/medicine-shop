import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/dashboard.css";

function Dashboard() {
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState({ name: "", stock: "", price: "" });

  const navigate = useNavigate();

  const userName = localStorage.getItem("name");
  const userEmail = localStorage.getItem("email");

  const fetchData = async () => {
    const res = await API.get("/medicines");
    setMedicines(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addMedicine = async () => {
    await API.post("/medicines", form);
    setForm({ name: "", stock: "", price: "" });
    fetchData();
  };

  const deleteMedicine = async (id) => {
    await API.delete(`/medicines/${id}`);
    fetchData();
  };

  const updateStock = async (id) => {
    const newStock = prompt("Enter new stock:");
    if (!newStock) return;

    await API.put(`/medicines/${id}`, { stock: newStock });
    fetchData();
  };

  const updatePrice = async (id) => {
    const newPrice = prompt("Enter new price:");
    if (!newPrice) return;

    await API.put(`/medicines/${id}`, { price: newPrice });
    fetchData();
  };

  const changePassword = async () => {
    const oldPassword = prompt("Old Password:");
    const newPassword = prompt("New Password:");

    if (!oldPassword || !newPassword) return;

    await API.put("/auth/change-password", {
      oldPassword,
      newPassword,
    });

    alert("Password changed");
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-container">

      {/* TOP BAR */}
      <div className="top-bar">
        <h2>💊 Medicine Dashboard</h2>

        <div className="user-box">
          <p><b>{userName}</b></p>
          <p>{userEmail}</p>

          <button onClick={changePassword}>
            Change Password
          </button>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* ADD FORM */}
      <div className="card">
        <h3>Add Medicine</h3>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Stock (1 = 10 tabs)"
          value={form.stock}
          onChange={(e) =>
            setForm({ ...form, stock: e.target.value })
          }
        />

        <input
          placeholder="Price (per strip)"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <button onClick={addMedicine}>Add</button>
      </div>

      {/* TABLE */}
      <div className="card">
        <h3>Medicine List</h3>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Stock</th>
              <th>Tablets</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {medicines.map((m) => (
              <tr key={m._id}>
                <td>{m.name}</td>
                <td>{m.stock}</td>
                <td>{m.stock * 10}</td>
                <td>₹{m.price}</td>
                <td>
                  <button onClick={() => updateStock(m._id)}>
                    Stock
                  </button>

                  <button onClick={() => updatePrice(m._id)}>
                    Price
                  </button>

                  <button onClick={() => deleteMedicine(m._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;