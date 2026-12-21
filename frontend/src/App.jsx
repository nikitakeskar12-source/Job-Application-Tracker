
import { useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Form state
  const [formData, setFormData] = useState({
    companyName: "",
    jobRole: "",
    location: "",
    applicationDate: new Date().toISOString().split("T")[0],
    status: "Applied",
    notes: ""
  });

  // Filter applications by company, role and status
  const filteredApplications = applications.filter((app) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      app.companyName.toLowerCase().includes(search) ||
      app.jobRole.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Fetch all applications
  const fetchApplications = async () => {
    try {
      const response = await API.get("/applications");
      setApplications(response.data);
    } catch (error) {
      console.error("Error fetching applications:", error);
      alert("Unable to load applications. Check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      companyName: "",
      jobRole: "",
      location: "",
      applicationDate: new Date().toISOString().split("T")[0],
      status: "Applied",
      notes: ""
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Add or update application
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await API.put(`/applications/${editingId}`, formData);
        alert("Application updated successfully!");
      } else {
        await API.post("/applications", formData);
        alert("Application added successfully!");
      }

      resetForm();
      await fetchApplications();

    } catch (error) {
      console.error("Error saving application:", error);
      alert(
        error.response?.data?.message || "Unable to save application."
      );
    }
  };

  // Edit application
  const handleEdit = (app) => {
    setEditingId(app._id);

    setFormData({
      companyName: app.companyName,
      jobRole: app.jobRole,
      location: app.location || "",
      applicationDate: new Date(app.applicationDate)
        .toISOString()
        .split("T")[0],
      status: app.status,
      notes: app.notes || ""
    });

    setShowForm(true);
  };

  // Delete application
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/applications/${id}`);
      alert("Application deleted successfully!");
      await fetchApplications();

    } catch (error) {
      console.error("Error deleting application:", error);
      alert("Unable to delete application.");
    }
  };

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <div>
          <h1>JobTrack</h1>
          <p>Manage your job applications in one place.</p>
        </div>

        <button
          className="add-button"
          onClick={() => {
            if (showForm && !editingId) {
              resetForm();
            } else {
              resetForm();
              setShowForm(true);
            }
          }}
        >
          + Add Application
        </button>
      </header>

      <main className="container">

        {/* Dashboard Statistics */}
        <h2>Dashboard Overview</h2>

        <div className="stats">

          <div className="stat-card">
            <h3>Total Applications</h3>
            <p>{applications.length}</p>
          </div>

          <div className="stat-card">
            <h3>Applied</h3>
            <p>
              {applications.filter(
                (app) => app.status === "Applied"
              ).length}
            </p>
          </div>

          <div className="stat-card">
            <h3>Interviews</h3>
            <p>
              {applications.filter(
                (app) => app.status === "Interview"
              ).length}
            </p>
          </div>

          <div className="stat-card">
            <h3>Selected</h3>
            <p>
              {applications.filter(
                (app) => app.status === "Selected"
              ).length}
            </p>
          </div>

          <div className="stat-card">
            <h3>Rejected</h3>
            <p>
              {applications.filter(
                (app) => app.status === "Rejected"
              ).length}
            </p>
          </div>

        </div>

        {/* Add and Edit Form */}
        {showForm && (
          <section className="applications-section form-section">

            <h2>
              {editingId ? "Edit Application" : "Add New Application"}
            </h2>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="companyName"
                placeholder="Company Name"
                value={formData.companyName}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="jobRole"
                placeholder="Job Role"
                value={formData.jobRole}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
              />

              <label>Application Date</label>

              <input
                type="date"
                name="applicationDate"
                value={formData.applicationDate}
                onChange={handleChange}
                required
              />

              <label>Application Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>

              <textarea
                name="notes"
                placeholder="Additional Notes"
                value={formData.notes}
                onChange={handleChange}
              />

              <button type="submit" className="add-button">
                {editingId ? "Update Application" : "Save Application"}
              </button>

              <button
                type="button"
                className="delete-button"
                onClick={resetForm}
              >
                Cancel
              </button>

            </form>
          </section>
        )}

        {/* Applications Table */}
        <section className="applications-section">

          <h2>My Applications</h2>

          {/* Search and Status Filter */}
          <div className="filter-search">

            <input
              type="text"
              className="search-input"
              placeholder="Search by company name or job role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              className="status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

          </div>

          {loading ? (
            <p>Loading applications...</p>

          ) : applications.length === 0 ? (
            <p className="empty-message">
              No applications found. Add your first job application!
            </p>

          ) : filteredApplications.length === 0 ? (
            <p className="empty-message">
              No matching applications found. Try another search or status filter.
            </p>

          ) : (

            <div className="table-wrapper">

              <table>

                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Job Role</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.map((app) => (

                    <tr key={app._id}>

                      <td>{app.companyName}</td>
                      <td>{app.jobRole}</td>
                      <td>{app.location || "Not specified"}</td>

                      <td>
                        {new Date(
                          app.applicationDate
                        ).toLocaleDateString()}
                      </td>

                      <td>
                        <span
                          className={`status ${app.status.toLowerCase()}`}
                        >
                          {app.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="edit-button"
                          onClick={() => handleEdit(app)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(app._id)}
                        >
                          Delete
                        </button>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>

            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
