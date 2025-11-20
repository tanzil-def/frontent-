import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";  // ✅ corrected path
import { AppContext } from "../context/AppContext";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(AppContext);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await api.post("/auth/login", formData);

      // Save token & user
      localStorage.setItem("access_token", res.data.access_token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);

      // Navigate to home
      navigate("/", { replace: true });
    } catch (error) {
      setErrorMsg(
        error.response?.status === 401
          ? "Invalid email or password!"
          : "Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>
        {errorMsg && <p className="text-red-500 text-center mb-4">{errorMsg}</p>}

        <div className="mb-4">
          <label className="block mb-1 text-gray-600">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            className="w-full border px-3 py-2 rounded"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1 text-gray-600">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            className="w-full border px-3 py-2 rounded"
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
