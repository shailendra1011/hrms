"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function CreatePackage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        package_name: "",
        service_type: "",
        from_city: "",
        vehicle_name: "",
        price: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });

        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: "",
            }));
        }
    };

    const validateForm = () => {
        let newErrors = {};

        if (!formData.package_name.trim()) {
            newErrors.package_name = "Package name is required";
        }

        if (!formData.service_type.trim()) {
            newErrors.service_type = "Service type is required";
        }

        if (!formData.price) {
            newErrors.price = "Price is required";
        } else if (Number(formData.price) <= 0) {
            newErrors.price = "Price must be greater than 0";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const isValid = validateForm();

        if (!isValid) return; // Stop API call

        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/add-edit-package`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData),
                }
            );
            const data = await response.json();
            if (data.status_code == 200) {
                router.push("/package");
            }
            if (!response.ok) {
                throw new Error("Failed to create package");
            }

        } catch (err) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-6">

            <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-10">

                {/* Header */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-800">
                        Create New Package
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Fill the details below to add a new package.
                    </p>
                </div>

                {error && (
                    <div className="mb-6 bg-red-100 text-red-600 p-3 rounded-lg text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Package Name */}
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">
                            Package Name
                        </label>
                        <input
                            type="text"
                            name="package_name"
                            value={formData.package_name}
                            onChange={handleChange}
                            placeholder="Enter package name"
                            className={`w-full p-3 rounded-xl border transition focus:outline-none focus:ring-2
        ${errors.package_name
                                    ? "border-red-500 focus:ring-red-300"
                                    : "border-gray-300 focus:ring-indigo-400"
                                }`}
                        />
                        {errors.package_name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.package_name}
                            </p>
                        )}
                    </div>

                    {/* Service Type */}
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">
                            Service Type
                        </label>
                        <select
                            name="service_type"
                            value={formData.service_type}
                            onChange={handleChange}
                            className={`w-full p-3 rounded-xl border transition focus:outline-none focus:ring-2
        ${errors.service_type
                                    ? "border-red-500 focus:ring-red-300"
                                    : "border-gray-300 focus:ring-indigo-400"
                                }`}
                        >
                            <option value="">Select Service Type</option>
                            <option value="Local">Local</option>
                            <option value="Outstation">Outstation</option>
                            <option value="Airport">Airport</option>
                        </select>
                        {errors.service_type && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.service_type}
                            </p>
                        )}
                    </div>

                    {/* Two Column Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* From City */}
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                From City
                            </label>
                            <input
                                type="text"
                                name="from_city"
                                value={formData.from_city}
                                onChange={handleChange}
                                placeholder="Enter city"
                                className={`w-full p-3 rounded-xl border transition focus:outline-none focus:ring-2
          ${errors.from_city
                                        ? "border-red-500 focus:ring-red-300"
                                        : "border-gray-300 focus:ring-indigo-400"
                                    }`}
                            />
                            {errors.from_city && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.from_city}
                                </p>
                            )}
                        </div>

                        {/* Vehicle Name */}
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                Vehicle Name
                            </label>
                            <input
                                type="text"
                                name="vehicle_name"
                                value={formData.vehicle_name}
                                onChange={handleChange}
                                placeholder="Enter vehicle"
                                className={`w-full p-3 rounded-xl border transition focus:outline-none focus:ring-2
          ${errors.vehicle_name
                                        ? "border-red-500 focus:ring-red-300"
                                        : "border-gray-300 focus:ring-indigo-400"
                                    }`}
                            />
                            {errors.vehicle_name && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.vehicle_name}
                                </p>
                            )}
                        </div>

                    </div>

                    {/* Price */}
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-700">
                            Price (₹)
                        </label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="Enter price"
                            className={`w-full p-3 rounded-xl border transition focus:outline-none focus:ring-2
        ${errors.price
                                    ? "border-red-500 focus:ring-red-300"
                                    : "border-gray-300 focus:ring-indigo-400"
                                }`}
                        />
                        {errors.price && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.price}
                            </p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-4 pt-4">

                        <button
                            type="button"
                            onClick={() => router.push("/packages")}
                            className="px-6 py-3 rounded-xl border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-md disabled:opacity-60"
                        >
                            {loading ? "Creating..." : "Create Package"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
