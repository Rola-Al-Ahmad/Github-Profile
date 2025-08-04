import React from "react";
import HeaderData from "./HeaderData";

const ProfileInfo = ({ profile }) => {
  return (
    <>
      <img
        src={profile?.avatar_url}
        alt={`${profile?.login || "GitHub user"} avatar`}
        className="github-header-img"
      />
      <div className="profile-header">
        <HeaderData profile={profile} />
      </div>
      <div className="header-profile-info">
        <h1>{profile?.name}</h1>
        <p>{profile?.bio || "Bio Not Specified"}</p>
      </div>
    </>
  );
};

export default React.memo(ProfileInfo);
