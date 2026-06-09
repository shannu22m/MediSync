import React, { createContext, useEffect, useState, useCallback } from "react";
import axios from "axios";
export const AppContext = createContext();
import { toast } from "react-toastify";

const AppContextProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [allDoctors, setDoctors] = useState([]);
  const [userInfo, setUserInfo] = useState(false);
  const [utoken, setutoken] = useState(
    localStorage.getItem("utoken") ? localStorage.getItem("utoken") : false,
  );
  const [isLoading, setIsLoading] = useState(false);

  // ── Dark Mode ──────────────────────────────────────────────────────────────
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("prescripto_dark") === "true";
  });

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("prescripto_dark", String(next));
      return next;
    });
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [darkMode]);

  // ── Favourites ─────────────────────────────────────────────────────────────
  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("prescripto_favs") || "[]");
    } catch {
      return [];
    }
  });

  const toggleFavourite = useCallback((docId) => {
    setFavourites((prev) => {
      const updated = prev.includes(docId)
        ? prev.filter((id) => id !== docId)
        : [...prev, docId];
      localStorage.setItem("prescripto_favs", JSON.stringify(updated));
      return updated;
    });
  }, []);

  // ── Doctor Data ────────────────────────────────────────────────────────────
  const fetchDoctorsData = async () => {
    try {
      const { data } = await axios.post(`${backendUrl}/api/doctor/list`);
      if (data.success) {
        setDoctors(data.message);
      } else {
        throw new Error("Can't retrieve doctors data");
      }
    } catch (err) {
      console.log(err || "Something went wrong");
      toast.error(err.message || "Something went wrong");
    }
  };

  const fetchUserInfo = async () => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/get-info`,
        {},
        { headers: { utoken } },
      );
      if (data.success) {
        setUserInfo(data.message);
      } else {
        throw new Error("Failed to retrieve User information");
      }
    } catch (err) {
      console.log(err || "Something went wrong");
      toast.error(err.message || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchDoctorsData();
  }, []);

  useEffect(() => {
    if (utoken) {
      fetchUserInfo();
    } else {
      setUserInfo(false);
    }
  }, [utoken]);

  return (
    <AppContext.Provider
      value={{
        allDoctors,
        backendUrl,
        utoken,
        setutoken,
        userInfo,
        setUserInfo,
        fetchUserInfo,
        fetchDoctorsData,
        isLoading,
        setIsLoading,
        darkMode,
        toggleDarkMode,
        favourites,
        toggleFavourite,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
