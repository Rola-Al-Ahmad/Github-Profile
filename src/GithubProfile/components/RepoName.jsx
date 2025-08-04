import React, { useCallback } from "react";
import useEllipsis from "../../hooks/useEllipsis";

const RepoName = ({ repo }) => {
  const [nameRef, isNameEllipsed] = useEllipsis([repo.name || repo.login]);

  const handleClick = useCallback(() => {
    window.open(repo.html_url, "_blank", "noopener,noreferrer");
  }, [repo.html_url]);

  return (
    <h2
      ref={nameRef}
      className={`repo-name ${isNameEllipsed ? "ellipsed" : ""}`}
      onClick={handleClick}
      title={repo.name || repo.login}
    >
      {repo.name || repo.login}
    </h2>
  );
};

export default React.memo(RepoName);
