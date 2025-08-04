import React from "react";
import { PropagateLoader } from "react-spinners";

import ProfileInfo from "./components/ProfileInfo";
import RepoSection from "./components/RepoSection";

const GithubProfile = ({ profileLoading, profile, repos, profileError }) => {
  return profileLoading ? (
    <div className="profile-loading">
      <PropagateLoader color="white" size={30} />
    </div>
  ) : profileError ? (
    <p className="profile-error">{profileError}</p>
  ) : (
    <div className="github-profile-container">
      <ProfileInfo profile={profile} />
      <RepoSection repos={repos} />
    </div>
  );
};

export default React.memo(GithubProfile);
