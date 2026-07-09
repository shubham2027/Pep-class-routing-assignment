import { useState } from "react";

const SportsForm = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [sport, setSport] = useState("");

  const submitForm = (e) => {
    e.preventDefault();

    const formData = {
      name,
      age,
      sport,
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

        setName("");
        setAge("");
        setSport("");
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-96">
      <h2 className="text-2xl font-bold text-center mb-4">Sports Form</h2>

      <form onSubmit={submitForm} className="space-y-4">
        <input
          className="w-full border rounded p-2"
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full border rounded p-2"
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          className="w-full border rounded p-2"
          type="text"
          placeholder="Enter Sport"
          value={sport}
          onChange={(e) => setSport(e.target.value)}
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Submit
        </button>
      </form>

      <div className="mt-6">
        <h3 className="font-semibold">Form Data</h3>
        <p>Name: {name}</p>
        <p>Age: {age}</p>
        <p>Sport: {sport}</p>
      </div>
    </div>
  );
};

export default SportsForm;