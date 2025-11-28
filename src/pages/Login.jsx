import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/AppContext";

// Define the base URL for the backend API
const BACKEND_URL = "http://127.0.0.1:8000";

const Login = () => {
  const { setUser } = useContext(AppContext);
  const navigate = useNavigate();

  const [state, setState] = useState("Sign Up"); // Sign Up or Login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (state === "Sign Up") {
        // Register patient
        await axios.post(`${BACKEND_URL}/auth/register`, {
          full_name: name,
          email,
          password,
          role: "patient",
        });
        alert("Account created! Please login.");
        setState("Login");
        setName("");
        setEmail("");
        setPassword("");
      } else {
        // Login
        const res = await axios.post(`${BACKEND_URL}/auth/login`, {
          email,
          password,
        });
        const data = res.data;

        // Save token and user info
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);

        // Redirect based on role
        if (data.user.role === "admin") {
          navigate("/dashboard");
        } else if (data.user.role === "doctor") {
          navigate("/doctor/dashboard");
        } else {
          navigate("/my-appointments");
        }

        window.scrollTo(0, 0); // Scroll to top on new page
      }
    } catch (err) {
      console.error(err); // Changed from console.log to console.error
      setError(err.response?.data?.detail || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="min-h-[80vh] flex items-center" onSubmit={onSubmitHandler}>
      <div className="flex flex-col gap-3 m-auto items-center p-8 min-w-[340px] sm:min-w-96 rounded-xl text-zinc-600 text-sm shadow-lg">
        <p className="text-2xl font-semibold">
          {state === "Sign Up" ? "Create Account" : "Login"}
        </p>
        <p>
          Please {state === "Sign Up" ? "sign up" : "login"} to book appointment
        </p>

        {state === "Sign Up" && (
          <div className="w-full">
            <p>Full Name</p>
            <input
              type="text"
              autoComplete="name"
              className="border border-zinc-300 rounded-full w-full p-2 mt-1"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="w-full">
          <p>Email</p>
          <input
            type="email"
            autoComplete="email"
            className="border border-zinc-300 rounded-full w-full p-2 mt-1"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <input
            type="password"
            autoComplete={state === "Login" ? "current-password" : "new-password"}
            className="border border-zinc-300 rounded-full w-full p-2 mt-1"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p className="text-red-600">{error}</p>}

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded-md text-base mt-2 disabled:opacity-50 transition"
          disabled={loading}
        >
          {loading
            ? "Please wait..."
            : state === "Sign Up"
            ? "Create Account"
            : "Login"}
        </button>

        {state === "Sign Up" ? (
          <p>
            Already have an account?{" "}
            <span
              onClick={() => setState("Login")}
              className="text-blue-600 underline cursor-pointer"
            >
              Login here
            </span>
          </p>
        ) : (
          <p>
            Create a new account -{" "}
            <span
              onClick={() => setState("Sign Up")}
              className="text-blue-600 underline cursor-pointer"
            >
              Click here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
