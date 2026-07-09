import { useState } from "react";

const Attendance = () => {
  const [attendance, setAttendance] = useState("");

  const submitAttendance = (e) => {
    e.preventDefault();

    const formData = {
      attendance,
    };

    fetch("https://662203b327fcd16fa6c87950.mockapi.io/api/v1/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Request Failed");
        }
        return response.json();
      })
      .then((data) => {
        console.log(data);
        setAttendance("");
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-96">
      <h2 className="text-2xl font-bold text-center mb-4">Attendance</h2>

      <form onSubmit={submitAttendance}>
        <textarea
          className="w-full border rounded p-2 h-32"
          value={attendance}
          onChange={(e) => setAttendance(e.target.value)}
          placeholder="Enter attendance details..."
        />

        <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Attendance;