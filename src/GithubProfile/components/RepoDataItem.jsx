const RepoDataItem = ({
  icon,
  alt = "",
  value,
  small = false,
  center = false,
}) => {
  return (
    <div
      className="repo-data-item flex items-center gap-2"
      style={center ? { alignSelf: "center" } : undefined}
    >
      {icon && (
        <img
          src={icon}
          alt={alt}
          style={{ width: "17px", objectFit: "contain" }}
        />
      )}
      <p
        style={{
          fontSize: small ? "9px" : "inherit",
          color: "var(--quaternary-color)",
        }}
      >
        {value}
      </p>
    </div>
  );
};

export default RepoDataItem;
