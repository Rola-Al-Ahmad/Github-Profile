import React, { useCallback, useMemo, useState } from "react";

import RepoData from "./RepoData";
import RepoDescription from "./RepoDescription";
import RepoName from "./RepoName";

const ReposCard = ({ repos }) => {
  const [visible, setVisible] = useState(4);

  // Memoize the sliced repos to avoid recalculating on each render unless repos or visible changes
  const visibleRepos = useMemo(() => repos.slice(0, visible), [repos, visible]);

  // Memoize the click handler to prevent unnecessary re-creation
  const handleViewMore = useCallback(() => {
    setVisible((prevVisible) => prevVisible + 8);
  }, []);

  return (
    <>
      <div className="github-repos">
        {visibleRepos.map((repo) => (
          <div className="repo-card" key={repo.id}>
            <RepoName repo={repo} />
            <p className="repo-meta">
              <RepoDescription description={repo.description} />
              {repo.language && <> | {repo.language}</>}
            </p>

            <RepoData repo={repo} />
          </div>
        ))}
      </div>
      {visible < repos.length && (
        <button onClick={handleViewMore} className="view-all">
          Show more
        </button>
      )}
    </>
  );
};

export default React.memo(ReposCard);
