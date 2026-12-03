import { clearAccessToken } from "./tokenManager";
import { useAuth } from "../features/auth/context/AuthContext";

const { setUser } = useAuth();

clearAccessToken();
setUser(null);
