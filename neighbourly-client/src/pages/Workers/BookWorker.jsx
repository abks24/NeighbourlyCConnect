import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";

const BookWorker = () => {
  const { id } = useParams();
  const { user: resident } = useAuth();
  const [message, setMessage] = useState("");
  const { data: worker } = useQuery({
    queryKey: ["worker", id],
    queryFn: async () => {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/user/${id}`);
      return res.json();
    },
  });

  const handleBooking = async () => {
    const bookingData = {
      resident: {
        email: resident.email,
        name: resident.displayName,
      },
      worker: {
        email: worker.email,
        name: worker.displayName,
        workerType: worker.workerType,
      },
    };
    const res = await fetch(`${import.meta.env.VITE_API_URL}/booking`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookingData),
    });
    if (res.ok) setMessage("Booking successful!");
    else setMessage("Booking failed.");
  };

  if (!worker) return <div>Loading...</div>;

  return (
    <div>
      <h2>Book {worker.displayName}</h2>
      <p>Type: {worker.workerType}</p>
      <button className="btn btn-success" onClick={handleBooking}>
        Confirm Booking
      </button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default BookWorker;
