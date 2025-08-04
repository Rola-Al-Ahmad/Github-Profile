import React from "react";
import ReposCard from "./ReposCard";

const RepoSection = ({ repos }) => {
  if (repos.length > 0) {
    return <ReposCard repos={repos} />;
  }
  return (
    <p
      className="no-repos-message"
      style={{
        textAlign: "center",
        fontSize: "1.5rem",
        marginTop: "5rem",
        color: "var(--quaternary-color)",
      }}
    >
      No repositories found.
    </p>
  );
};

export default React.memo(RepoSection);
