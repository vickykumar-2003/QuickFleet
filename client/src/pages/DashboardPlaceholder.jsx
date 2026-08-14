const DashboardPlaceholder = ({ role }) => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{role} Dashboard</h1>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <p className="text-gray-600">
          This is a placeholder for the {role} dashboard. The actual functionality and layout will be implemented in subsequent development phases.
        </p>
      </div>
    </div>
  );
};

export default DashboardPlaceholder;
