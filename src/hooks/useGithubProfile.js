import { useReducer, useEffect, useCallback, useRef } from "react";
import axios from "axios";

const githubAPI = import.meta.env.DEV ? import.meta.env.VITE_GITHUB_API || null : null;

const initialState = {
    profile: null,
    repos: [],
    loading: false,
    error: null,
};

function githubReducer(state, action) {
    switch (action.type) {
        case "FETCH_START":
            return { ...state, loading: true, error: null };
        case "FETCH_SUCCESS":
            return {
                ...state,
                loading: false,
                profile: action.payload.profile,
                repos: action.payload.repos,
                error: null,
            };
        case "FETCH_ERROR":
            return { ...state, loading: false, error: action.payload };
        case "CLEAR":
            return initialState;
        default:
            return state;
    }
}

export function useGithubProfile(userProfile) {
    const [state, dispatch] = useReducer(githubReducer, initialState);

    const fetchedDefault = useRef(false);

    const fetchProfileData = useCallback(async (login) => {
        if (!login) return;

        dispatch({ type: "FETCH_START" });

        try {
            const headers = githubAPI ? {
                Authorization: `Bearer ${githubAPI}`,
            } : {};

            const [profileRes, reposRes] = await Promise.all([
                axios.get(`https://api.github.com/users/${login}`, {
                    headers,
                }),
                axios.get(
                    `https://api.github.com/users/${login}/repos`,
                    { headers }
                ),
            ]);

            dispatch({
                type: "FETCH_SUCCESS",
                payload: { profile: profileRes.data, repos: reposRes.data },
            });
        } catch (error) {
            dispatch({ type: "FETCH_ERROR", payload: error.message });
        }
    }, []);

    useEffect(() => {
        if (userProfile?.login) {
            fetchProfileData(userProfile.login);
        } else if (!fetchedDefault.current) {
            // Fetch default user only once
            fetchedDefault.current = true;

            const fetchDefault = async () => {
                try {
                    const response = await axios.get("https://api.github.com/users/Rola-Al-Ahmad");
                    fetchProfileData(response.data.login);
                } catch (err) {
                    dispatch({ type: "FETCH_ERROR", payload: err.message });
                }
            };

            fetchDefault();
        }
    }, [userProfile, fetchProfileData]);

    return {
        ...state,
        refetch: fetchProfileData,
        clear: () => dispatch({ type: "CLEAR" }),
    };
}
