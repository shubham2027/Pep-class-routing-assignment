import { useState } from "react";

const Feedback = () => {
  const [feedback, setFeedback] = useState("");

  const submitFeedback = (e) => {
    e.preventDefault();

    const formData = {
      feedback,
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
        setFeedback("");
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-96">
      <h2 className="text-2xl font-bold text-center mb-4">Feedback</h2>

      <form onSubmit={submitFeedback}>
        <textarea
          className="w-full border rounded p-2 h-32"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Enter your feedback..."
        />

        <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Feedback;