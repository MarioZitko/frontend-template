import { createContext } from "react";
import type { AuthContextType } from "./authcontext.types";

export const AuthContext = createContext<AuthContextType | undefined>(
	undefined
);
