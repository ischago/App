import { useContext } from "react";
import { userContext } from "../context/authContext";

export const useAuth = () => {
  const context = useContext(userContext);

  if (!context) {
    return new Error("There is not authas provider");
  }

  return context;
};
