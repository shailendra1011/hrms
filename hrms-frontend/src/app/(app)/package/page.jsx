"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Packages() {
  const router = useRouter();

  const [packages, setPackages] = useState([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  // Fetch Packages
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/packages`
        );
        const result = await response.json();
        setPackages(result.data || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPackages();
  }, []);

  // Sorting Function
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  // Search Filter
  const filteredPackages = packages.filter((item) =>
    item.package_name?.toLowerCase().includes(search.toLowerCase())
  );

  // Apply Sorting
  const sortedPackages = [...filteredPackages].sort((a, b) => {
    if (!sortField) return 0;

    const aValue = a[sortField] || "";
    const bValue = b[sortField] || "";

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-800">
          Packages
        </h2>

        <button
          onClick={() => router.push("/package/create")}
          className="bg-gray-800 hover:bg-black text-white px-6 py-2.5 rounded-xl shadow-sm transition"
        >
          + Add Package
        </button>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">

        {/* Card Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-700">
            Package List
          </h3>

          <input
            type="text"
            placeholder="Search package..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">

            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th
                  onClick={() => handleSort("package_name")}
                  className="px-6 py-4 cursor-pointer hover:text-indigo-600"
                >
                  Package
                  {sortField === "package_name" &&
                    (sortOrder === "asc" ? " ▲" : " ▼")}
                </th>

                <th
                  onClick={() => handleSort("service_type")}
                  className="px-6 py-4 cursor-pointer hover:text-indigo-600"
                >
                  Service
                  {sortField === "service_type" &&
                    (sortOrder === "asc" ? " ▲" : " ▼")}
                </th>

                <th
                  onClick={() => handleSort("from_city")}
                  className="px-6 py-4 cursor-pointer hover:text-indigo-600"
                >
                  City
                  {sortField === "from_city" &&
                    (sortOrder === "asc" ? " ▲" : " ▼")}
                </th>

                <th className="px-6 py-4">Vehicle</th>

                <th
                  onClick={() => handleSort("price")}
                  className="px-6 py-4 cursor-pointer hover:text-indigo-600"
                >
                  Price
                  {sortField === "price" &&
                    (sortOrder === "asc" ? " ▲" : " ▼")}
                </th>

                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody>
              {sortedPackages.length > 0 ? (
                sortedPackages.map((item) => (
                  <tr
                    key={item._id}
                    className="border-t border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {item.package_name}
                    </td>

                    <td className="px-6 py-4">
                      <span className="px-3 py-1 text-xs rounded-full bg-indigo-100 text-indigo-600">
                        {item.service_type}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {item.from_city || "-"}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {item.vehicle_name || "-"}
                    </td>

                    <td className="px-6 py-4 font-semibold text-gray-700">
                      ₹ {item.price}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() =>
                          router.push(`/packages/${item._id}/edit`)
                        }
                        className="text-indigo-600 hover:text-indigo-800 font-medium"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-10 text-gray-400"
                  >
                    No packages found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <span>
            Showing {sortedPackages.length} of {packages.length} entries
          </span>

          <div className="flex gap-2">
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-100 transition">
              Previous
            </button>
            <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-100 transition">
              Next
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
