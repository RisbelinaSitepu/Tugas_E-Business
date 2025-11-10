import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]); // Menyimpan data user
  const [loading, setLoading] = useState(true); // Status loading
  const [error, setError] = useState(null); // Status error

  // Mengambil data menggunakan useEffect
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
          throw new Error("Gagal mengambil data pengguna!");
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // Hanya dijalankan sekali saat komponen pertama kali dimuat

  // Tampilan saat loading
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-3 text-blue-600 font-semibold">Memuat data pengguna...</p>
        </div>
      </div>
    );
  }

  // Tampilan saat error
  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-red-600 font-semibold">Terjadi kesalahan: {error}</p>
      </div>
    );
  }

  // Tampilan utama saat data berhasil diambil
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        📋 Daftar Pengguna
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="p-5 bg-white rounded-2xl shadow-md hover:shadow-lg transition border border-gray-200"
          >
            <h2 className="text-xl font-semibold text-blue-600">{user.name}</h2>
            <p className="text-gray-700 mt-1">{user.email}</p>
            <p className="text-gray-600 text-sm mt-1 italic">
              {user.company.name}
            </p>
            <div className="mt-3 text-sm text-gray-500">
              <p>📞 {user.phone}</p>
              <p>🌐 {user.website}</p>
              <p>🏠 {user.address.city}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;