"use client";

import { Post } from "@/types/feed";
import Image from "next/image";

interface Props {
  posts: Post[];
}

const PostGrid = ({ posts }: Props) => {
  return (
    <>
      <div className="grid grid-cols-3 gap-[2px] sm:gap-2 px-[2px] sm:px-4">
        {posts.map((post, index) => (
          <div
            key={index}
            className="relative aspect-square overflow-hidden cursor-pointer"
          >
            <Image
              src={`${process.env.NEXT_PUBLIC_API_URL}/assets/${post.pictures[0].directus_files_id}`}
              alt={`Post ${index}`}
              unoptimized
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default PostGrid;
