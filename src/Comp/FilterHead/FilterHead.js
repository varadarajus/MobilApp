const FilterHead = ({ task }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "6px",
        padding: "10px",
        marginBottom: "10px",
        background: "#f9f9f9",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <p><b>Status:</b> {task.status}</p>
        <p>...</p>
      </div>
      <h3>{task.projectName}</h3>
      <p>{task.description}</p>
    </div>
  );
};

export default FilterHead;
