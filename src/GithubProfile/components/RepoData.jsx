import React, { useMemo } from "react";

import star from "../../assets/Star.svg";
import nesting from "../../assets/Nesting.svg";
import chield from "../../assets/Chield_alt.svg";

import formatUpdatedAt from "../../utils/updatedAt";
import RepoDataItem from "./RepoDataItem";

const RepoData = ({ repo }) => {
  const repoData = useMemo(() => {
    const data = [];

    if (repo.open_issues_count > 0) {
      data.push({
        key: "license",
        icon: chield,
        alt: "license",
        value: "MIT",
      });
    }

    data.push(
      {
        key: "forks",
        icon: nesting,
        alt: "forks",
        value: repo.forks_count,
      },
      {
        key: "stars",
        icon: star,
        alt: "stars",
        value: repo.stargazers_count,
      },
      {
        key: "updated",
        value: `updated ${formatUpdatedAt(repo.updated_at)}`,
        small: true,
        center: true,
      }
    );

    return data;
  }, [repo]);

  return (
    <div className="repo-data">
      {repoData.map(({ key, icon, alt, value, small, center }) => (
        <RepoDataItem
          key={key}
          icon={icon}
          alt={alt}
          value={value}
          small={small}
          center={center}
        />
      ))}
    </div>
  );
};

export default React.memo(RepoData);
