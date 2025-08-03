"use client";

import PostCard from "@/components/post-card";
import withAuth from "@/lib/withAuth";
import { getFeed } from "@/services/feedService";
import { UserFeedItem } from "@/types/feed"; // Changed from UserPost
import { useQuery } from "@tanstack/react-query";

const Home = () => {
  const { data, isPending, error, isError } = useQuery<UserFeedItem[], Error>({
    queryKey: ["feed"],
    queryFn: getFeed,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  console.log(data);

  if (isPending) {
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 9999,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              border: "4px solid #f3f3f3",
              borderTop: "4px solid #f97316", // orange
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
              margin: "0 auto 16px",
            }}
          ></div>
          <p style={{ color: "#666", margin: 0 }}>Loading...</p>
          <style jsx>{`
            @keyframes spin {
              0% {
                transform: rotate(0deg);
              }
              100% {
                transform: rotate(360deg);
              }
            }
          `}</style>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500 p-4">
        <p>Error loading feed: {error?.message}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center text-muted-foreground p-8">
        <p>No posts found in your feed</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-none flex flex-col justify-center items-center gap-4">
      {data.map((feedItem) =>
        feedItem?.posts?.map((userPost, index) => (
          <PostCard key={`${feedItem.id}-${index}`} post={userPost.posts_id} />
        ))
      )}
    </div>
  );
};

export default withAuth(Home);
