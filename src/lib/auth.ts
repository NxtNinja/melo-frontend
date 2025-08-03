import { api } from "./api";

export const logout = async () => {
  try {
    // Call your backend logout endpoint
    await api.post("/auth/logout");
    
    // Clear any client-side storage if needed
    // localStorage.removeItem('user');
    // sessionStorage.clear();
    
    // Redirect to login page
    window.location.href = "/login";
  } catch (error) {
    console.error("Logout error:", error);
    // Even if the API call fails, redirect to login
    window.location.href = "/login";
  }
};

export const checkAuthStatus = async (): Promise<boolean> => {
  try {
    // Call your backend to verify the session
    const response = await api.get("/auth/me");
    return response.status === 200;
  } catch (error) {
    return false;
  }
};
