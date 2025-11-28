import { useState, useRef } from "react"; // Added useRef for file input reset
import axios from "axios";

const BACKEND_URL = "http://127.0.0.1:8000"; // Your backend URL

const AddDoctor = () => {
  const fileInputRef = useRef(null); // Ref to access the file input DOM element

  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    degree: "",
    about: "",
    consultation_fee: "",
    languages: "",
    user_id: "",
    file: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = new FormData();
      // Append only non-empty fields to the FormData object
      for (const key in formData) {
        if (formData[key] !== "" && formData[key] !== null) {
          data.append(key, formData[key]);
        }
      }

      // Optional: Retrieve token from localStorage for authorization
      const token = localStorage.getItem("token"); 

      await axios.post(`${BACKEND_URL}/doctors`, data, {
        headers: {
          // Axios automatically sets "Content-Type" to multipart/form-data with the correct boundary when sending a FormData object.
          // We can remove this line unless a specific boundary is required by the backend.
          // "Content-Type": "multipart/form-data", 
          Authorization: token ? `Bearer ${token}` : undefined, // Only send header if token exists
        },
      });

      setSuccess("Doctor added successfully!");
      // Reset form fields
      setFormData({
        name: "",
        specialization: "",
        degree: "",
        about: "",
        consultation_fee: "",
        languages: "",
        user_id: "",
        file: null,
      });
      // Explicitly reset the file input element's value
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white shadow-lg rounded-lg mt-10">
      <h2 className="text-2xl font-semibold mb-6">Add Doctor</h2>
      {error && <p className="text-red-600 mb-3">{error}</p>}
      {success && <p className="text-green-600 mb-3">{success}</p>}

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div>
          <label className="block mb-1 font-medium">Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Specialization *</label>
          <input
            type="text"
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Degree</label>
          <input
            type="text"
            name="degree"
            value={formData.degree}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">About</label>
          <textarea
            name="about"
            value={formData.about}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
            rows="3"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Consultation Fee</label>
          <input
            type="number"
            name="consultation_fee"
            value={formData.consultation_fee}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Languages</label>
          <input
            type="text"
            name="languages"
            value={formData.languages}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">User ID *</label>
          <input
            type="number"
            name="user_id"
            value={formData.user_id}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Profile Image</label>
          <input
            type="file"
            name="file"
            ref={fileInputRef} // Attach the ref here
            accept="image/*"
            onChange={handleChange}
            className="w-full"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 mt-2 transition disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Add Doctor"}
        </button>
      </form>
    </div>
  );
};

export default AddDoctor;
