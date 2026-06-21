function ProgressBar({ progress }) {
  return (
    <div
      style={{
        width: "100%",
        height: "10px",
        background: "#ddd",
        borderRadius: "10px",
        overflow: "hidden",
        margin: "10px 0",
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: "100%",
          background: "#4CAF50",
        }}
      />
    </div>
  );
}

export default ProgressBar;