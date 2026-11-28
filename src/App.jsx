
import "./App.css";

import { useReducer, useRef, useEffect } from "react";


// ==========================================
// 1. CONSTANTS
// ==========================================

const STORAGE_KEY = "carepoint_appointments";

const INITIAL_APPOINTMENTS = [
  {
    id: 1,
    name: "Ahmed Hassan",
    service: "Cardiology",
    hour: "09:30",
    date: "2026-11-28",
    status: "confirmed",
  },
  {
    id: 2,
    name: "Mariam Ali",
    service: "Radiology",
    hour: "10:15",
    date: "2026-11-28",
    status: "pending",
  },
];


// ==========================================
// 2. LOCAL STORAGE
// ==========================================

// Read appointments from Local Storage
function loadAppointments(initialState) {
  try {
    const savedAppointments = localStorage.getItem(STORAGE_KEY);

    if (savedAppointments !== null) {
      const parsedAppointments = JSON.parse(savedAppointments);

      // Make sure saved data is an array
      if (Array.isArray(parsedAppointments)) {
        return parsedAppointments;
      }
    }

    return initialState;

  } catch (error) {
    console.error("Error loading appointments:", error);

    return initialState;
  }
}


// ==========================================
// 3. REDUCER
// ==========================================

function reducer(state, action) {

  switch (action.type) {

    // Create a new appointment
    case "CREATE":

      return [
        ...state,
        {
          id: crypto.randomUUID(),
          ...action.payload,
          status: "pending",
        },
      ];


    // Confirm an appointment
    case "CONFIRM":

      return state.map((appointment) =>
        appointment.id === action.payload
          ? { ...appointment, status: "confirmed" }
          : appointment
      );


    // Cancel an appointment
    case "CANCEL":

      return state.map((appointment) =>
        appointment.id === action.payload
          ? { ...appointment, status: "cancelled" }
          : appointment
      );


    // Clear all appointments
    case "CLEAR_ALL":

      return [];


    default:

      return state;
  }
}


// ==========================================
// 4. HELPER FUNCTIONS
// ==========================================

// Format date to a readable format
function formatDate(date) {

  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}


// ==========================================
// 5. MAIN COMPONENT
// ==========================================

export default function App() {

  // Manage appointments using useReducer
  const [appointments, dispatch] = useReducer(
    reducer,
    INITIAL_APPOINTMENTS,
    loadAppointments
  );


  // Input references
  const getValueFromName = useRef(null);
  const getValueFromService = useRef(null);
  const getValueFromHour = useRef(null);
  const getValueFromDate = useRef(null);


  // ==========================================
  // 6. SAVE DATA TO LOCAL STORAGE
  // ==========================================

  useEffect(() => {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(appointments)
    );

  }, [appointments]);


  // ==========================================
  // 7. CREATE APPOINTMENT
  // ==========================================

  function Collection(event) {

    event.preventDefault();

    const name = getValueFromName.current.value.trim();
    const service = getValueFromService.current.value;
    const hour = getValueFromHour.current.value;
    const date = getValueFromDate.current.value;


    // Check if all fields have values
    if (!name || !service || !hour || !date) {
      alert("Please fill in all fields");
      return;
    }


    // Dispatch CREATE action
    dispatch({
      type: "CREATE",

      payload: {
        name,
        service,
        hour,
        date,
      },
    });


    // Clear inputs after creating appointment
    getValueFromName.current.value = "";
    getValueFromService.current.value = "";
    getValueFromHour.current.value = "";
    getValueFromDate.current.value = "";
  }


  // ==========================================
  // 8. CONFIRM APPOINTMENT
  // ==========================================

  function confirmAppointment(id) {

    dispatch({
      type: "CONFIRM",
      payload: id,
    });

  }


  // ==========================================
  // 9. CANCEL APPOINTMENT
  // ==========================================

  function cancelAppointment(id) {

    dispatch({
      type: "CANCEL",
      payload: id,
    });

  }


  // ==========================================
  // 10. CLEAR ALL APPOINTMENTS
  // ==========================================

  function clearAllAppointments() {

    if (appointments.length === 0) return;

    const confirmClear = window.confirm(
      "Are you sure you want to delete all appointments?"
    );

    if (!confirmClear) return;

    dispatch({
      type: "CLEAR_ALL",
    });

  }


  // ==========================================
  // 11. RENDER
  // ==========================================

  return (

    <main className="min-h-screen bg-[#EFF5F4] px-5 py-12">

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">


        {/* ================================
            HEADER
        ================================= */}

        <header className="text-center">

          <h1 className="text-3xl font-bold text-[#17243A]">
            Hagzak
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Your Health, Your Time.
          </p>

        </header>



        {/* ================================
            CREATE APPOINTMENT
        ================================= */}

        <section className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-7">

            <h2 className="text-2xl font-bold text-[#17243A]">
              Create appointment
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Enter the patient information below.
            </p>

          </div>


          <form
            onSubmit={Collection}
            className="flex flex-col gap-5"
          >


            {/* Patient Name */}

            <div className="flex min-w-0 flex-col gap-2">

              <label className="text-sm font-semibold text-[#17243A]">
                Patient name
              </label>

              <input
                ref={getValueFromName}
                type="text"
                placeholder="Enter patient name"
                className="block box-border h-12 w-full min-w-0 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-left text-sm leading-6 text-[#17243A] placeholder:text-slate-400 outline-none transition focus:border-[#0F9F91] focus:ring-2 focus:ring-[#0F9F91]/20"
              />

            </div>



            {/* Department */}

            <div className="flex flex-col gap-2">

              <label className="text-sm font-semibold text-[#17243A]">
                Department
              </label>

              <select
                ref={getValueFromService}
                defaultValue=""
                className="box-border h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-600 outline-none transition focus:border-[#0F9F91] focus:ring-2 focus:ring-[#0F9F91]/20"
              >

                <option value="" disabled>
                  Choose a department
                </option>

                <option value="Emergency Room">
                  Emergency Room
                </option>

                <option value="Intensive Care Unit">
                  Intensive Care Unit
                </option>

                <option value="Cardiology">
                  Cardiology
                </option>

                <option value="Radiology">
                  Radiology
                </option>

                <option value="Medical Laboratory">
                  Medical Laboratory
                </option>

                <option value="Outpatient Clinics">
                  Outpatient Clinics
                </option>

                <option value="Pharmacy">
                  Pharmacy
                </option>

              </select>

            </div>



            {/* Date and Time */}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">


              {/* Date */}

              <div className="flex flex-col gap-2">

                <label className="text-sm font-semibold text-[#17243A]">
                  Date
                </label>

                <input
                  ref={getValueFromDate}
                  type="date"
                  className="box-border h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-600 outline-none transition focus:border-[#0F9F91] focus:ring-2 focus:ring-[#0F9F91]/20"
                />

              </div>



              {/* Time */}

              <div className="flex flex-col gap-2">

                <label className="text-sm font-semibold text-[#17243A]">
                  Time
                </label>

                <input
                  ref={getValueFromHour}
                  type="time"
                  className="box-border h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-600 outline-none transition focus:border-[#0F9F91] focus:ring-2 focus:ring-[#0F9F91]/20"
                />

              </div>

            </div>



            {/* Submit */}

            <button
              type="submit"
              className="mt-2 h-12 w-full rounded-xl bg-[#0F9F91] px-6 font-semibold text-white shadow-md shadow-teal-100 transition duration-300 hover:bg-[#0B897D] active:scale-[0.98] sm:w-fit"
            >
              Book appointment
            </button>


          </form>

        </section>



        {/* ================================
            TODAY'S SCHEDULE
        ================================= */}

        <section className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">


          {/* Schedule Header */}

          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

            <div>

              <h2 className="text-2xl font-bold text-[#17243A]">
                Today's schedule
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                A quick look at your upcoming visits.
              </p>

            </div>


            <div className="flex items-center gap-3">

              <span className="rounded-full bg-[#E6F7F4] px-4 py-2 text-xs font-semibold text-[#0F9F91]">
                {appointments.length} TOTAL
              </span>


              {/* Clear All Button */}

              <button
                onClick={clearAllAppointments}
                disabled={appointments.length === 0}
                className="rounded-lg bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Clear All
              </button>

            </div>

          </div>



          {/* Appointments List */}

          <div className="flex flex-col gap-4">


            {appointments.map((i) => (

              <div
                key={i.id}
                className="grid grid-cols-1 items-center gap-5 rounded-xl bg-[#F7FAFC] p-5 transition duration-300 hover:bg-[#EFF5F4] sm:grid-cols-[100px_1fr_auto]"
              >


                {/* Appointment Time */}

                <div>

                  <h3 className="text-lg font-bold text-[#0F9F91]">
                    {i.hour}
                  </h3>

                  <p className="text-xs text-slate-400">
                    {formatDate(i.date)}
                  </p>

                </div>



                {/* Patient Information */}

                <div>

                  <h3 className="font-semibold text-[#17243A]">
                    {i.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {i.service}
                  </p>

                </div>



                {/* Status and Actions */}

                <div className="flex flex-wrap items-center gap-2">


                  {/* Status */}

                  <span
                    className={`rounded-full px-4 py-2 text-xs font-semibold ${
                      i.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : i.status === "cancelled"
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {i.status === "confirmed"
                      ? "Confirmed"
                      : i.status === "cancelled"
                      ? "Cancelled"
                      : "Pending"}
                  </span>



                  {/* Confirm Button */}

                  {i.status !== "confirmed" && (

                    <button
                      onClick={() => confirmAppointment(i.id)}
                      className="rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-700"
                    >
                      Confirm
                    </button>

                  )}



                  {/* Cancel Button */}

                  {i.status !== "cancelled" && (

                    <button
                      onClick={() => cancelAppointment(i.id)}
                      className="rounded-lg bg-red-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-600"
                    >
                      Cancel
                    </button>

                  )}


                </div>

              </div>

            ))}



            {/* Empty State */}

            {appointments.length === 0 && (

              <div className="py-12 text-center">

                <h3 className="text-lg font-semibold text-[#17243A]">
                  No appointments yet
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Create your first appointment to get started.
                </p>

              </div>

            )}


          </div>

        </section>


      </div>

    </main>

  );
}

























