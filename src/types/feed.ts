import { User } from "@directus/types";

export interface Picture {
  id: number;
  posts_id: string;
  directus_files_id: string;
}

export interface Comment {
  // Add comment properties based on your comment structure
  id: string;
  user_created: User;
  comment: string;
  date_created: string;
  // Add other comment fields as needed
}

export interface Like {
  // Add like properties based on your like structure
  id: string;
  user_created: string;
  post: string;
  // Add other like fields as needed
}

export interface Post {
  id: string;
  user_created: User;
  date_created: string;
  caption: string;
  show_to_explore: boolean;
  pictures: Picture[];
  comments: Comment[];
  likes: Like[];
}

export interface UserPost {
  posts_id: Post;
}

export interface UserFeedItem {
  id: string;
  user: string;
  posts: UserPost[];
}

export interface FeedResponse {
  data: UserFeedItem[];
}
