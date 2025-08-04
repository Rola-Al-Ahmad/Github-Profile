import React from "react";
import useEllipsis from "../../hooks/useEllipsis";

function RepoDescription({ description }) {
  const [descRef, isDescEllipsed] = useEllipsis([description]);

  return (
    <span
      ref={descRef}
      className={`repo-description ${isDescEllipsed ? "ellipsed" : ""}`}
      title={description}
    >
      {description || "No Description"}
    </span>
  );
}

export default React.memo(RepoDescription);
