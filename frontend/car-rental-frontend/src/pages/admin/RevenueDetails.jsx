import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import { useParams } from "react-router-dom";

const RevenueDetails = () => {
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const { status } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      const snap = await getDocs(collection(db, "bookings"));
      const data = snap.docs
        .map(doc => ({
          id: doc.id,
          ...doc.data(),
        }))
        .filter(booking => (status ? booking.status === status : true));

      setPayments(data);
      setFilteredPayments(data);
    };

    fetchData();
  }, [status]);

  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const filtered = payments.filter(p =>
      p.userEmail?.toLowerCase().includes(term) ||
      p.carName?.toLowerCase().includes(term) ||
      p.paymentType?.toLowerCase().includes(term)
    );
    setFilteredPayments(filtered);
  }, [searchTerm, payments]);

  return (
    <div className="p-6 mt-24">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        {status === "confirmed"
          ? "Confirmed Revenue Details"
          : status === "pending"
          ? "Pending Revenue Details"
          : "All Revenue Details"}
      </h1>

      
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by user, car or payment type..."
          className="w-full md:w-1/3 px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
        <table className="w-full table-auto text-sm text-left text-gray-700">
          <thead className="bg-blue-100 text-blue-800 uppercase text-xs font-semibold tracking-wide">
            <tr>
              <th className="p-4">#</th>
              <th className="p-4">User Email</th>
              <th className="p-4">Car</th>
              <th className="p-4">Amount (Rs.)</th>
              <th className="p-4">Date</th>
              <th className="p-4">Payment Type</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.length > 0 ? (
              filteredPayments.map((p, index) => (
                <tr
                  key={p.id}
                  className={`border-t transition duration-200 hover:bg-blue-50 ${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  }`}
                >
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4">{p.userEmail}</td>
                  <td className="p-4">{p.carName}</td>
                  <td className="p-4 font-semibold text-green-600">
                    {(p.amount / 100).toFixed(2)}
                  </td>
                  <td className="p-4">
                    {p.createdAt?.toDate().toLocaleDateString() || "N/A"}
                  </td>
                  <td className="p-4 capitalize">{p.paymentType || "Stripe"}</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        p.status === "confirmed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center p-6 text-gray-500">
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RevenueDetails;
