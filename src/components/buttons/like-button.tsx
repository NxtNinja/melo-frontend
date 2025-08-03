import { api } from "@/lib/api";
import withAuth from "@/lib/withAuth";
import { Post } from "@/types/feed";
import { User } from "@directus/types";
import { useQueryClient } from "@tanstack/react-query";
import { HeartIcon } from "lucide-react";
import React from "react";

type Props = {
  post: Post;
  user: User;
};

const LikeButton = ({ post, user }: Props) => {
  console.log(post);

  const isliked = post.likes.find((like) => like.user_created === user.id);

  const queryClient = useQueryClient();

  const addLike = async () => {
    try {
      await api.post("/items/likes", {
        post: post.id,
      });

      queryClient.invalidateQueries({ queryKey: ["feed"] });
    } catch (error) {
      console.log(error);
    }
  };

  const removeLike = async () => {
    try {
      if (isliked) {
        const likekId = post.likes.find(
          (like) => like.user_created === user.id
        );

        await api.delete(`/items/likes/${likekId?.id}`);
        queryClient.invalidateQueries({ queryKey: ["feed"] });
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex gap-2 items-center justify-center">
      {isliked ? (
        <HeartIcon
          onClick={removeLike}
          fill="red"
          className="text-red-500 hover:text-red-700 size-6"
        />
      ) : (
        <HeartIcon
          onClick={addLike}
          className="text-red-500 hover:text-red-700 size-6"
        />
      )}

      <p className="">
        {post.likes.length} {post.likes.length > 1 ? "Likes" : "Like"}
      </p>
    </div>
  );
};

export default withAuth(LikeButton);
