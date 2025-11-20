import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import axios from "axios";

// Backend base URL
const API_URL = "http://127.0.0.1:8000";

const Appointment = () => {
    // --- State & Context Initialization ---
    const { docId } = useParams();
    const { doctors, currencySymbol } = useContext(AppContext);
    const token = localStorage.getItem("access_token");
    const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

    const [docInfo, setDocInfo] = useState(null);
    const [docSlots, setDocSlots] = useState([]);
    const [slotIndex, setSlotIndex] = useState(0);
    const [slotTime, setSlotTime] = useState('');
    const [bookingMessage, setBookingMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);

    // --- Utility Functions ---
    const formatDate = (date) => date.toISOString().split('T')[0];
    const formatTimeForAPI = (date) => date.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

    // --- Fetch Doctor Info (type-safe) ---
   useEffect(() => {
  if (doctors.length > 0) {
    const info = doctors.find(doc => doc.id.toString() === docId);
    setDocInfo(info || null);
  } else {
    // Optional: fetch single doctor from backend
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(`${API_URL}/doctors/${docId}/`);
        setDocInfo(res.data);
      } catch (err) {
        console.error("Error fetching doctor:", err);
        setDocInfo(null);
      }
    };
    fetchDoctor();
  }
}, [doctors, docId]);


    // --- Fetch Available Slots ---
    const getAvailableSlots = async () => {
        if (!docInfo) return;
        setLoading(true);
        try {
            const res = await axios.get(`${API_URL}/appointments/`, {
                headers: { Authorization: `Bearer ${token}` },
                params: { doctor_id: docId }
            });

            const bookedAppointments = res.data;
            const bookedSlots = new Set(
                bookedAppointments
                    .filter(a => ['booked', 'confirmed'].includes(a.status))
                    .map(a => `${a.appointment_date}T${a.appointment_time.substring(0,5)}`)
            );

            const slots = [];
            const today = new Date();

            for (let i = 0; i < 7; i++) {
                const currentDate = new Date(today);
                currentDate.setDate(today.getDate() + i);
                currentDate.setSeconds(0,0);

                const endTime = new Date(currentDate);
                endTime.setHours(21,0,0,0); // 9 PM End Time

                if (i === 0) {
                    // Logic for setting start time today
                    let startHour = currentDate.getHours();
                    let startMinute = currentDate.getMinutes();
                    if (startMinute < 30) currentDate.setMinutes(30, 0, 0); // Next half-hour
                    else currentDate.setHours(startHour + 1, 0, 0, 0); // Next hour mark
                    
                    if (currentDate.getHours() < 10) currentDate.setHours(10, 0, 0, 0); // Minimum 10 AM
                } else {
                    currentDate.setHours(10,0,0,0); // 10 AM Start Time for other days
                }

                const daySlots = [];
                const dateKey = formatDate(currentDate);

                while (currentDate < endTime) {
                    const formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    const timeKey = formatTimeForAPI(currentDate).substring(0,5);
                    const slotKey = `${dateKey}T${timeKey}`;
                    
                    // Check if slot is booked
                    if (!bookedSlots.has(slotKey)) {
                        daySlots.push({ datetime: new Date(currentDate), time: formattedTime, dateKey, timeKey });
                    }
                    currentDate.setMinutes(currentDate.getMinutes() + 30); // Increment by 30 minutes
                }

                if (daySlots.length > 0) slots.push(daySlots);
            }

            setDocSlots(slots);
            setSlotIndex(0); // Select the first available day
            setSlotTime(''); // Clear any selected time
        } catch (err) {
            console.error("Error fetching slots:", err);
            setBookingMessage({ text: "Failed to load time slots.", type: "error" });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (docInfo) getAvailableSlots();
    }, [docInfo, token]);

    // --- Booking Handler ---
    const handleBooking = async () => {
        if (!token) {
            setBookingMessage({ text: "Please login to book an appointment.", type: "error" });
            return;
        }
        if (!slotTime) {
            setBookingMessage({ text: "Please select a time slot.", type: "error" });
            return;
        }

        const selectedSlot = docSlots[slotIndex]?.find(s => s.time === slotTime);
        if (!selectedSlot) {
            setBookingMessage({ text: "Selected slot data is missing.", type: "error" });
            return;
        }

        setLoading(true);
        setBookingMessage({ text: "Booking...", type: "info" });
        try {
            const user = JSON.parse(localStorage.getItem('user')); // Retrieve user info
            if (!user || !user.id) throw new Error("User info missing. Please log in again.");

            const payload = {
                doctor_id: parseInt(docId),
                patient_id: user.id,
                appointment_date: selectedSlot.dateKey,
                appointment_time: selectedSlot.timeKey + ":00",
                fee: docInfo.consultation_fee,
                status: "booked", // Initial status
                notes: "Initial booking request"
            };

            const res = await axios.post(`${API_URL}/appointments/`, payload, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setBookingMessage({ text: `Appointment booked successfully! ID: ${res.data.id}.`, type: "success" });
            setSlotTime(''); // Clear selection
            getAvailableSlots(); // Refresh slots after successful booking
        } catch (err) {
            console.error(err);
            setBookingMessage({ text: err.response?.data?.detail || err.message || "Booking failed.", type: "error" });
        } finally {
            setLoading(false);
        }
    };

    // --- Render ---
    if (loading && !docInfo) return <div className="text-center py-20">Loading Doctor Information...</div>;
    if (!docInfo) return <div className="text-center py-20">Doctor not found</div>;

    return (
        <div className="p-4 sm:p-8">
            {/* Doctor Info Block */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div>
                    <img src={docInfo.photo_url || assets.default_doctor_img} alt={docInfo.name} className="w-full sm:max-w-72 h-64 object-cover rounded-lg" />
                </div>
                <div className="flex-1 border p-8 bg-white rounded-lg shadow-lg">
                    <p className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        {docInfo.name} <img src={assets.verified_icon} className="w-5 h-5" alt="verified" />
                    </p>
                    <p className="text-gray-600 mt-1">{docInfo.degree} - {docInfo.specialization}</p>
                    <p className="mt-3 text-gray-500 line-clamp-3">{docInfo.about}</p>
                    <p className="mt-4 text-gray-700 font-bold text-2xl">{currencySymbol}{docInfo.consultation_fee}</p>
                </div>
            </div>

            {/* Slots Selection Block */}
            <div className="mt-6 sm:ml-72 sm:pl-4">
                <h3 className="text-xl font-semibold mb-4">Booking Slots</h3>

                {/* Date Selector */}
                <div className="flex gap-3 overflow-x-auto pb-3 border-b border-gray-200">
                    {docSlots.length > 0 ? docSlots.map((day, i) => (
                        <div key={i} onClick={() => { setSlotIndex(i); setSlotTime(''); }}
                            className={`text-center py-3 px-2 min-w-20 cursor-pointer rounded-lg transition-colors ${slotIndex===i?'bg-primary text-white':'border border-gray-300 hover:bg-gray-50'}`}>
                            <p className="text-sm font-semibold">{daysOfWeek[day[0].datetime.getDay()]}</p>
                            <p className="text-lg font-bold">{day[0].datetime.getDate()}</p>
                            <p className="text-xs">{day[0].datetime.toLocaleDateString([], { month:'short' })}</p>
                        </div>
                    )) : <p className="text-red-500 p-3">{loading ? "Checking slots..." : "No available slots in the next 7 days"}</p>}
                </div>

                {/* Time Selector */}
                <div className="mt-6 flex gap-3 flex-wrap">
                    {docSlots[slotIndex]?.map((slot,i) => (
                        <p key={i} onClick={()=>setSlotTime(slot.time)}
                            className={`px-5 py-2 rounded-full cursor-pointer transition-colors ${slot.time===slotTime?'bg-primary text-white':'border border-gray-300 text-gray-600 hover:bg-gray-100'}`}>
                            {slot.time.toLowerCase()}
                        </p>
                    ))}
                    {docSlots.length > 0 && docSlots[slotIndex]?.length === 0 && <p className="text-gray-500">No time slots available on this day.</p>}
                </div>

                {/* Booking Message */}
                {bookingMessage.text && <div className={`p-3 my-4 rounded-md text-sm font-medium ${bookingMessage.type==='error'?'bg-red-100 text-red-700':bookingMessage.type==='success'?'bg-green-100 text-green-700':'bg-blue-100 text-blue-700'}`}>{bookingMessage.text}</div>}

                {/* Book Button */}
                <button onClick={handleBooking} disabled={loading || !slotTime || docSlots.length===0}
                    className="mt-4 bg-primary hover:bg-primary-dark text-white px-10 py-3 rounded-full font-semibold transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
                    {loading ? 'Booking...' : 'Book Appointment'}
                </button>
            </div>

            <hr className="my-8" />

            {/* Related Doctors Block */}
            {docInfo.specialization && <RelatedDoctors docId={docId} speciality={docInfo.specialization} />}
        </div>
    );
};

export default Appointment;