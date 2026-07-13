import { FaEye, FaCheckCircle, FaTruck, FaTimesCircle } from "react-icons/fa";

const orders = [
  {
    id: "#ORD1001",
    customer: "John Doe",
    email: "john@mail.com",
    total: 1499,
    status: "Delivered",
    payment: "Paid",
  },
  {
    id: "#ORD1002",
    customer: "Emma Watson",
    email: "emma@mail.com",
    total: 799,
    status: "Pending",
    payment: "Pending",
  },
  {
    id: "#ORD1003",
    customer: "Alex Smith",
    email: "alex@mail.com",
    total: 2500,
    status: "Shipped",
    payment: "Paid",
  },
  {
    id: "#ORD1004",
    customer: "David Brown",
    email: "david@mail.com",
    total: 599,
    status: "Cancelled",
    payment: "Refunded",
  },
];

export default function OrdersPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Orders Management</h1>

        <p className="mt-2 text-gray-600">View and manage customer orders.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-600 text-white rounded-xl p-6 shadow">
          <h3>Total Orders</h3>
          <p className="text-4xl font-bold mt-3">120</p>
        </div>

        <div className="bg-green-600 text-white rounded-xl p-6 shadow">
          <h3>Delivered</h3>
          <p className="text-4xl font-bold mt-3">85</p>
        </div>

        <div className="bg-yellow-500 text-white rounded-xl p-6 shadow">
          <h3>Pending</h3>
          <p className="text-4xl font-bold mt-3">25</p>
        </div>

        <div className="bg-red-600 text-white rounded-xl p-6 shadow">
          <h3>Cancelled</h3>
          <p className="text-4xl font-bold mt-3">10</p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="px-6 py-4 text-left">Order ID</th>
              <th className="px-6 py-4 text-left">Customer</th>
              <th className="px-6 py-4 text-left">Email</th>
              <th className="px-6 py-4 text-left">Amount</th>
              <th className="px-6 py-4 text-left">Payment</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-semibold text-gray-800">
                  {order.id}
                </td>

                <td className="px-6 text-blue-600 py-4">{order.customer}</td>

                <td className="px-6 py-4 text-blue-600">{order.email}</td>

                <td className="px-6 py-4 font-bold text-green-600">
                  ${order.total}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      order.payment === "Paid"
                        ? "bg-green-100 text-green-700"
                        : order.payment === "Refunded"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {order.payment}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.status === "Shipped"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-red-100 text-red-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <div className="flex justify-center gap-3">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg">
                      <FaEye />
                    </button>

                    <button className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg">
                      <FaCheckCircle />
                    </button>

                    <button className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-lg">
                      <FaTruck />
                    </button>

                    <button className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg">
                      <FaTimesCircle />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
