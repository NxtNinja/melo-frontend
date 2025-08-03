// lib/withAuth.tsx
"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { api } from "@/lib/api";
import { User } from "@directus/types";

interface WithAuthProps {
  user?: User;
  refreshUser?: () => Promise<void>; // Add refresh function
}

// Simple loading component with minimal styling to prevent any flash
const AuthLoader = () => (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 9999,
      overflow: "hidden", // Prevent scrollbars
    }}
  >
    <div
      style={{
        textAlign: "center",
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        // Backup centering with flexbox
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          border: "4px solid #f3f3f3",
          borderTop: "4px solid #f97316", // orange
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
          margin: "0 auto 16px",
          // Ensure spinner stays in place
          flexShrink: 0,
        }}
      ></div>
      <p
        style={{
          color: "#666",
          margin: 0,
          fontSize: "14px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          whiteSpace: "nowrap", // Prevent text wrapping
        }}
      >
        Loading...
      </p>
      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        /* Ensure consistent centering across all browsers */
        * {
          box-sizing: border-box;
        }

        /* Additional mobile viewport fixes */
        @media screen and (max-width: 768px) {
          div {
            -webkit-transform: translate(-50%, -50%);
            -moz-transform: translate(-50%, -50%);
            -ms-transform: translate(-50%, -50%);
            transform: translate(-50%, -50%);
          }
        }

        /* Handle landscape mode on mobile */
        @media screen and (max-height: 500px) {
          div {
            position: fixed;
            top: 50vh;
            left: 50vw;
            transform: translate(-50%, -50%);
          }
        }

        /* Prevent zoom issues on iOS */
        @media screen and (-webkit-min-device-pixel-ratio: 2) {
          div {
            -webkit-backface-visibility: hidden;
            backface-visibility: hidden;
          }
        }
      `}</style>
    </div>
  </div>
);

// HOC function
function withAuth<P extends WithAuthProps>(
  WrappedComponent: React.ComponentType<P>,
  options?: {
    redirectTo?: string;
    loadingComponent?: React.ComponentType;
  }
) {
  const {
    redirectTo = "/login",
    loadingComponent: LoadingComponent = AuthLoader,
  } = options || {};

  return function AuthenticatedComponent(props: Omit<P, keyof WithAuthProps>) {
    const [user, setUser] = useState<User | null>(null);
    const [showComponent, setShowComponent] = useState(false);
    const checkInProgress = useRef(false);

    // Extract the auth check logic into a reusable function
    const fetchUserData = useCallback(async () => {
      try {
        console.log("Fetching user data...");
        const response = await api.get("/users/me", {
          params: {
            fields: [
              "*",
              "posts.*",
              "posts.pictures.*",
              "posts.user_created.*",
              "posts.likes.*",
              "posts.comments.user_created.*",
              "posts.comments.comment",
              "posts.comments.date_created",
            ],
          },
        });

        console.log("User data response:", response.data);

        if (response.data?.data) {
          setUser(response.data.data);
          return response.data.data;
        }
        return null;
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        throw error;
      }
    }, []);

    // Refresh function that can be called from child components
    const refreshUser = useCallback(async () => {
      try {
        console.log("Refreshing user data...");
        await fetchUserData();
        console.log("User data refreshed successfully");
      } catch (error) {
        console.error("Failed to refresh user data:", error);
      }
    }, [fetchUserData]);

    useEffect(() => {
      // Prevent multiple auth checks
      if (checkInProgress.current) return;
      checkInProgress.current = true;

      const checkAuth = async () => {
        try {
          console.log("Checking authentication...");
          const userData = await fetchUserData();

          if (userData) {
            setShowComponent(true);
            console.log("User authenticated:", userData.email);
          } else {
            // Immediate redirect - no state updates
            console.log("No user data found, redirecting immediately");
            const currentPath = window.location.pathname;
            const redirectUrl = `${redirectTo}?redirect=${encodeURIComponent(
              currentPath
            )}`;
            window.location.replace(redirectUrl);
          }
        } catch (error: any) {
          console.error("Auth check failed:", error);
          // Immediate redirect - no state updates
          console.log("Authentication failed, redirecting immediately");
          const currentPath = window.location.pathname;
          const redirectUrl = `${redirectTo}?redirect=${encodeURIComponent(
            currentPath
          )}`;
          window.location.replace(redirectUrl);
        }
      };

      // Start auth check immediately
      checkAuth();
    }, [redirectTo, fetchUserData]);

    // Don't render anything until we know the user is authenticated
    if (!showComponent || !user) {
      return <LoadingComponent />;
    }

    return (
      <WrappedComponent
        {...(props as P)}
        user={user}
        refreshUser={refreshUser}
      />
    );
  };
}

export default withAuth;
