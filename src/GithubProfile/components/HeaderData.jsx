import React, { useMemo } from "react";

const HeaderData = ({ profile }) => {
  const data = useMemo(
    () => ({
      Followers: profile?.followers,
      Following: profile?.following,
      Location: profile?.location || "Not Specified",
    }),
    [profile]
  );
  return (
    <div className="header-data">
      {Object.entries(data).map(([key, value]) => (
        <div className="github-data" key={key}>
          <p className="github-data-title">{key}</p>
          <p>{value}</p>
        </div>
      ))}
    </div>
  );
};

export default React.memo(HeaderData);
