import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

// Context & Assets
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors";

// API Base URLs
const API_URL = "http://127.0.0.1:8000";
const BACKEND_URL = "http://127.0.0.1:8000";
const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

const Appointment = () => {
    // --- Context, Params, and Initial Setup ---
    const { docId } = useParams();
    const { doctors, currencySymbol } = useContext(AppContext);
    const token = localStorage.getItem("access_token");

    // --- State Management ---
    const [docInfo, setDocInfo] = useState(null);
    const [docSlots, setDocSlots] = useState([]);
    const [slotIndex, setSlotIndex] = useState(0);
    const [slotTime, setSlotTime] = useState('');
    const [bookingMessage, setBookingMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);
    const [patientData, setPatientData] = useState({
        hospitalNumber: '',
        mobileNumber: localStorage.getItem('user_mobile') || '',
        fullName: '',
        dateOfBirth: '', // DD-MM-YYYY
        age: '', // Y/M/D
        gender: '',
    });

    // --- Utility Functions & Handlers ---
    const formatDate = (date) => date.toISOString().split('T')[0];
    const formatTimeForAPI = (date) => date.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setPatientData(prev => ({ ...prev, [name]: value }));
    };

    // --- Fetch Doctor Info ---
    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                const res = await axios.get(`${API_URL}/doctors/${docId}/`);
                const doctorData = res.data;
                doctorData.photo_url = doctorData.photo_url ? `${BACKEND_URL}/${doctorData.photo_url}` : "/default-doctor.png";
                setDocInfo(doctorData);
            } catch (err) {
                setDocInfo(null);
                console.error("Error fetching doctor data:", err);
            }
        };

        if (doctors.length) {
            // Use data from context if available
            let info = doctors.find(doc => doc.id.toString() === docId);
            if (info) info.photo_url = info.photo_url ? `${BACKEND_URL}/${info.photo_url}` : "/default-doctor.png";
            setDocInfo(info || null);
        } else {
            // Fallback to direct API fetch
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

            // Calculate booked slots for quick lookup
            const bookedSlots = new Set(
                res.data
                    .filter(a => ['booked', 'confirmed'].includes(a.status))
                    .map(a => `${a.appointment_date}T${a.appointment_time.substring(0,5)}`)
            );

            const slots = [];
            const today = new Date();

            for (let i = 0; i < 7; i++) {
                const currentDate = new Date(today);
                currentDate.setDate(today.getDate() + i);
                currentDate.setSeconds(0,0);

                const dateKey = formatDate(currentDate);
                const endTime = new Date(currentDate); 
                endTime.setHours(21,0,0,0); // 9 PM End Time

                // Logic to set starting time (10 AM or current time + 30 min)
                if (i === 0) {
                    let startHour = currentDate.getHours();
                    let startMinute = currentDate.getMinutes();
                    if (startMinute < 30) currentDate.setMinutes(30,0,0);
                    else currentDate.setHours(startHour+1,0,0,0);
                    if (currentDate.getHours() < 10) currentDate.setHours(10,0,0,0);
                } else {
                    currentDate.setHours(10,0,0,0); // 10 AM Start Time for other days
                }

                const daySlots = [];
                
                // Generate 30-minute slots
                while(currentDate < endTime) {
                    const timeKey = formatTimeForAPI(currentDate).substring(0,5);
                    const formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                    if (!bookedSlots.has(`${dateKey}T${timeKey}`)) {
                        daySlots.push({ 
                            datetime: new Date(currentDate), 
                            time: formattedTime, // Store AM/PM time for display
                            timeKey: timeKey, // Store HH:MM time for API
                            dateKey 
                        });
                    }
                    currentDate.setMinutes(currentDate.getMinutes() + 30);
                }

                if(daySlots.length) slots.push(daySlots);
            }

            setDocSlots(slots); 
            setSlotIndex(0); 
            setSlotTime('');
        } catch (err) { 
            console.error("Error fetching slots:", err); 
            setBookingMessage({ text: "Failed to load time slots.", type: "error" });
        } finally { 
            setLoading(false); 
        }
    };

    // Fetch slots when docInfo is available
    useEffect(() => { 
        if (docInfo) getAvailableSlots(); 
    }, [docInfo, token]);

    // --- Booking Handler ---
    const handleBooking = async () => {
        const { hospitalNumber, mobileNumber, fullName, dateOfBirth, age, gender } = patientData;

        // Validation Checks
        if (!token) return setBookingMessage({ text:"Please login to book an appointment.", type:"error" });
        if (!slotTime) return setBookingMessage({ text:"Please select a time slot.", type:"error" });
        if (!fullName || !mobileNumber || !dateOfBirth || !gender)
            return setBookingMessage({ text:"Please fill in all required patient details.", type:"error" });
        
        const selectedSlot = docSlots[slotIndex]?.find(s => s.time === slotTime);
        if(!selectedSlot) return setBookingMessage({ text:"Selected slot data is missing.", type:"error" });

        setLoading(true); setBookingMessage({ text:"Booking...", type:"info" });
        
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            if (!user || !user.id) throw new Error("User info missing. Please log in again.");

            const payload = {
                doctor_id: parseInt(docId),
                patient_id: user.id,
                appointment_date: selectedSlot.dateKey,
                appointment_time: selectedSlot.timeKey + ":00", // Using HH:MM:00 for API
                fee: docInfo.consultation_fee,
                status: "booked",
                // Patient Details
                patient_name: fullName,
                hospital_number: hospitalNumber || null,
                patient_mobile: mobileNumber,
                date_of_birth: dateOfBirth,
                age: age || null,
                gender: gender,
                notes: `HN:${hospitalNumber}, Age:${age}`
            };

            const res = await axios.post(`${API_URL}/appointments/`, payload, { 
                headers: { Authorization:`Bearer ${token}` } 
            });
            
            setBookingMessage({ text:`Appointment booked successfully! ID: ${res.data.id}.`, type:"success" });
            setSlotTime(''); 
            getAvailableSlots(); // Refresh slots
        } catch (err) { 
            console.error(err); 
            setBookingMessage({ text: err.response?.data?.detail || err.message || "Booking failed.", type:"error" }); 
        } finally { 
            setLoading(false); 
        }
    };
    
    // --- Render Logic ---
    if (loading && !docInfo) return <div className="text-center py-20">Loading Doctor Information...</div>;
    if (!docInfo) return <div className="text-center py-20">Doctor not found</div>;

    // --- Main JSX Render ---
    return (
        <div className="p-4 sm:p-8">
            {/* Doctor Info Section */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div>
                    <img 
                        src={docInfo.photo_url || assets.default_doctor_img} 
                        alt={docInfo.name} 
                        className="w-full sm:max-w-72 h-64 object-cover rounded-lg"
                    />
                </div>
                <div className="flex-1 border p-6 bg-white rounded-lg shadow-lg">
                    <p className="text-2xl font-bold text-gray-900">{docInfo.name}</p>
                    <p className="text-gray-600 mt-1">{docInfo.degree} - {docInfo.specialization}</p>
                    <p className="mt-3 text-gray-500 line-clamp-3">{docInfo.about}</p>
                    <p className="mt-4 text-gray-700 font-bold text-2xl">{currencySymbol}{docInfo.consultation_fee}</p>
                </div>
            </div>
            
            <hr className="my-8" />
            
            {/* Slot Selection Section */}
            <div className="lg:max-w-4xl mx-auto">
                
                {/* Date Selector */}
                <div className="mt-6">
                    <h3 className="text-xl font-semibold mb-3">Select Date</h3>
                    <div className="flex gap-3 overflow-x-auto pb-3 border-b border-gray-200">
                        {docSlots.length > 0 ? docSlots.map((day,i)=>(
                            <div key={i} onClick={()=>{setSlotIndex(i); setSlotTime('');}}
                                className={`text-center py-3 px-3 min-w-20 cursor-pointer rounded-lg transition-colors 
                                    ${slotIndex===i?'bg-primary text-white':'border border-gray-300 hover:bg-gray-50'}`}>
                                <p className="text-sm font-semibold">{daysOfWeek[day[0].datetime.getDay()]}</p>
                                <p className="text-lg font-bold">{day[0].datetime.getDate()}</p>
                                <p className="text-xs">{day[0].datetime.toLocaleDateString([], { month:'short' })}</p>
                            </div>
                        )) : <p className="text-red-500 p-3">No available slots in the next 7 days</p>}
                    </div>
                </div>

                {/* Time Selector */}
                <div className="mt-6">
                    <h3 className="text-xl font-semibold mb-3">Select Time</h3>
                    <div className="flex flex-wrap gap-3">
                        {docSlots[slotIndex]?.map((slot,i)=>(
                            <button key={i} onClick={()=>setSlotTime(slot.time)}
                                className={`px-5 py-2 rounded-full border transition-colors 
                                    ${slot.time===slotTime?'bg-primary text-white':'border-gray-300 text-gray-600 hover:bg-gray-100'}`}>
                                {slot.time}
                            </button>
                        ))}
                        {docSlots.length > 0 && docSlots[slotIndex]?.length === 0 && <p className="text-gray-500">No time slots available on this day.</p>}
                    </div>
                </div>
            </div>

            <hr className="my-8" />

            {/* Patient Info Form */}
            {slotTime && (
                <div className="lg:max-w-4xl mx-auto">
                    <h3 className="text-xl font-semibold mb-3 text-primary">Patient Information</h3>
                    <div className="bg-gray-50 p-6 border border-gray-200 rounded-lg shadow-sm space-y-4">
                        
                    
                        {/* Mobile Number Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Mobile ({patientData.mobileNumber || '01*******34'}) <span className="text-red-500">*</span></label>
                            <input type="text" name="mobileNumber" placeholder="Mobile Number" value={patientData.mobileNumber} onChange={handleInputChange}
                                className="mt-1 block w-full border rounded-md p-3 border-gray-300"/>
                        </div>
                        {/* Name Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Full Name <span className="text-red-500">*</span></label>
                            <input type="text" name="fullName" placeholder="Full Name" maxLength="40" value={patientData.fullName} onChange={handleInputChange}
                                className="mt-1 block w-full border rounded-md p-3 border-gray-300"/>
                             <p className="text-xs text-gray-500 mt-1">{patientData.fullName.length} / 40</p>
                        </div>
                        {/* DOB, Age, Gender Group */}
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700">DOB (DD-MM-YYYY) <span className="text-red-500">*</span></label>
                                <input type="text" name="dateOfBirth" placeholder="DD-MM-YYYY" value={patientData.dateOfBirth} onChange={handleInputChange}
                                    className="mt-1 block w-full border rounded-md p-3 border-gray-300"/>
                            </div>
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700">Age</label>
                                <input type="text" name="age" placeholder="Y/M/D" value={patientData.age} onChange={handleInputChange}
                                    className="mt-1 block w-full border rounded-md p-3 border-gray-300"/>
                            </div>
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700">Gender <span className="text-red-500">*</span></label>
                                <select name="gender" value={patientData.gender} onChange={handleInputChange}
                                    className="mt-1 block w-full border rounded-md p-3 border-gray-300 bg-white">
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Booking Button & Message */}
            <div className="mt-6 lg:max-w-4xl mx-auto">
                {bookingMessage.text && 
                    <p className={`mb-4 p-3 rounded-md text-sm font-medium ${bookingMessage.type==='error'?'bg-red-100 text-red-700':'bg-green-100 text-green-700'}`}>
                        {bookingMessage.text}
                    </p>
                }
                {slotTime && (
                    <button 
                        onClick={handleBooking} 
                        disabled={loading || !patientData.fullName || !patientData.mobileNumber || !patientData.dateOfBirth || !patientData.gender} 
                        className="bg-primary hover:bg-primary-dark text-white px-10 py-3 rounded-full font-semibold transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
                        {loading ? 'Booking...' : 'Book Appointment'}
                    </button>
                )}
            </div>
            
            <hr className="my-8" />

            {/* Related Doctors */}
            {docInfo.specialization && <RelatedDoctors docId={docId} speciality={docInfo.specialization} />}
        </div>
    );
};

export default Appointment;