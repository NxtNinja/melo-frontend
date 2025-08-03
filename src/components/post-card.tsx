import { Post } from "@/types/feed";
import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import LikeButton from "./buttons/like-button";
import CommentButton from "./buttons/comment-button";

type Props = {
  post: Post;
};

const PostCard = ({ post }: Props) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Card className="w-full max-w-xl shadow-none rounded-none border-none sm:rounded-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full">
            <Image
              src={
                post.user_created.avatar
                  ? `${process.env.NEXT_PUBLIC_API_URL}/assets/${post.user_created.avatar}`
                  : `https://avatar.iran.liara.run/public/boy?username=${post.user_created.first_name}`
              }
              alt="User avatar"
              width={40}
              height={40}
              unoptimized={true}
              className="rounded-full object-cover w-full h-full"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span>
              {post.user_created.first_name} {post.user_created.last_name}
            </span>
            <span className="text-xs text-muted-foreground">
              {formatDate(post.date_created)}
            </span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="w-full overflow-hidden">
        <div className="text-base sm:text-lg font-medium">{post.caption}</div>

        <Carousel className="w-full">
          <CarouselContent className="-ml-1 sm:-ml-4">
            {post.pictures.map((item, index) => (
              <CarouselItem key={index} className="pl-1 sm:pl-4 ">
                <div className="p-0">
                  <Card className="rounded-none sm:rounded-lg shadow-none border-none">
                    <CardContent className="flex aspect-square items-center justify-center p-0 sm:h-[650px]">
                      <Image
                        src={`${process.env.NEXT_PUBLIC_API_URL}/assets/${item.directus_files_id}`}
                        alt="Post content"
                        width={400}
                        height={400}
                        unoptimized={true}
                        className="rounded-lg object-cover w-full h-full"
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {post.pictures.length > 1 && (
            <>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </>
          )}
        </Carousel>
      </CardContent>
      <CardFooter className="flex justify-start px-7 gap-6">
        <LikeButton post={post} />
        <CommentButton post={post} />
      </CardFooter>
    </Card>
  );
};

export default PostCard;
