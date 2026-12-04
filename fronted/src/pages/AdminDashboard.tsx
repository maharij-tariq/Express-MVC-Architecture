
export function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-800">
        Admin Dashboard
      </h1>

      <p className="mt-3 text-gray-600">
        Welcome to your admin panel!
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Products</h2>
          <p className="text-gray-500 mt-2">Manage Products</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Orders</h2>
          <p className="text-gray-500 mt-2">Manage Orders</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Users</h2>
          <p className="text-gray-500 mt-2">Manage Users</p>
        </div>

      </div>
    </div>
  );
}
