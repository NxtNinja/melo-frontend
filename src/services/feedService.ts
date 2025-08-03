import { api } from "@/lib/api";
import { FeedResponse, UserFeedItem } from "@/types/feed";

export async function getFeed(): Promise<UserFeedItem[]> {
  const response = await api.get<FeedResponse>("/items/feed", {
    params: {
      fields: [
        "*",
        "posts.posts_id.*",
        "posts.posts_id.pictures.*",
        "posts.posts_id.user_created.*",
        "posts.posts_id.likes.*",
        "posts.posts_id.comments.user_created.*",
        "posts.posts_id.comments.comment",
        "posts.posts_id.comments.date_created",
      ],
      "deep[posts][_sort]": "-posts_id.date_created",
    },
  });

  return response.data.data;
}
