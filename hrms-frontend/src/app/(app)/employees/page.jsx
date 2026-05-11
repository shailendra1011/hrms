"use client";

import { useEffect, useState } from "react";
import EmployeesHeader from "./components/EmployeesHeader";
import EmployeeStats from "./components/EmployeeStats";
import EmployeeFilters from "./components/EmployeeFilters";
import EmployeeTable from "./components/EmployeeTable";
import AddEmployeeModal from "./components/AddEmployeeModal";
import ViewEmployeeModal from "./components/ViewEmployeeModal";
import Pagination from "./components/Pagination";

export default function EmployeesPage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewEmp, setViewEmp] = useState(null);
  const [editEmp, setEditEmp] = useState(null); // for future edit modal

  const [employeeList, setEmployeeList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchEmployees();
  }, [search, dept, currentPage]);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://localhost:7002/admin/get/employees?search=${search}&department=${dept}&page=${currentPage}&limit=${itemsPerPage}`
      );
      const result = await response.json();

      if (result.status_code === 200) {
        const employees = result.data.employees.map((emp) => ({
          // keep raw data so ViewEmployeeModal gets all fields
          ...emp,
          id: emp._id,
          name: `${emp.first_name} ${emp.last_name}`,
          role: emp.employee_code,
          department: emp.department,
          email: emp.email,
          phone: emp.phone,
          status: emp.status || "Active",
          joined: new Date(emp.joining_date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          avatar: `${emp.first_name?.[0] || ""}${emp.last_name?.[0] || ""}`.toUpperCase(),
          avatarBg: "bg-violet-100 text-violet-700",
        }));

        setEmployeeList(employees);
        setTotalPages(result.data.pagination.total_pages);
      }
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = () => {
    // refetch so the new employee appears with server data
    fetchEmployees();
  };

  const handleDelete = async (emp) => {
    if (!confirm(`Delete ${emp.name}?`)) return;
    try {
      await fetch(`http://localhost:7002/admin/delete/employee/${emp.id}`, {
        method: "DELETE",
      });
      fetchEmployees();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="space-y-5">
      <EmployeesHeader
        total={employeeList.length}
        onAdd={() => setShowAddModal(true)}
      />

      <EmployeeStats employeeList={employeeList} />

      <EmployeeFilters
        search={search}
        setSearch={setSearch}
        dept={dept}
        setDept={setDept}
      />

      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : (
        <EmployeeTable
          employees={employeeList}
          onView={(emp) => setViewEmp(emp)}
          onEdit={(emp) => setEditEmp(emp)}
          onDelete={handleDelete}
        />
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {/* Add Modal */}
      {showAddModal && (
        <AddEmployeeModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddEmployee}
        />
      )}

      {/* View Modal */}
      {viewEmp && (
        <ViewEmployeeModal
          emp={viewEmp}
          onClose={() => setViewEmp(null)}
          onEdit={(emp) => {
            setViewEmp(null);
            setEditEmp(emp);
          }}
        />
      )}
    </div>
  );
}