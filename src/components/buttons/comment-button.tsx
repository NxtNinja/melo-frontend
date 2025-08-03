"use client";

import { Post } from "@/types/feed";
import { MessageCircle } from "lucide-react";
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";

import Image from "next/image";
import { useIsMobile } from "@/hooks/use-mobile";
import CommentBox from "./comment-box";
import { User } from "@directus/types";

type Props = {
  post: Post;
  user?: User; // From withAuth
  refreshUser?: () => Promise<void>; // From withAuth
};

const CommentButton = ({ post, user, refreshUser }: Props) => {
  const isMobile = useIsMobile();

  // Local state to manage comments optimistically

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Handle when a new comment is added

  const commentList = (
    <div className="flex flex-col gap-7 max-h-[400px] overflow-y-auto pr-2">
      {post.comments.map((c, index) => (
        <div key={c.id || index} className="flex gap-3 items-start">
          <div className="w-10 h-10 rounded-full">
            <Image
              src={
                c.user_created.avatar
                  ? `${process.env.NEXT_PUBLIC_API_URL}/assets/${c.user_created.avatar}`
                  : `https://avatar.iran.liara.run/public/boy?username=${c.user_created.first_name}`
              }
              alt="User avatar"
              width={40}
              height={40}
              unoptimized
              className="rounded-full object-cover w-full h-full"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
              <span className="font-medium text-xs">
                {c.user_created?.first_name} {c.user_created?.last_name}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatDate(c.date_created)}
              </span>
            </div>
            <span className="text-sm text-muted-foreground">{c.comment}</span>
          </div>
        </div>
      ))}
    </div>
  );

  const trigger = (
    <div className="flex gap-2 items-center justify-center cursor-pointer">
      <MessageCircle className="size-5" />
      <p>
        {post.comments.length}{" "}
        {post.comments.length > 1 ? "Comments" : "Comment"}{" "}
      </p>
    </div>
  );

  return isMobile ? (
    <Drawer>
      <DrawerTrigger asChild>{trigger}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Comments</DrawerTitle>
        </DrawerHeader>
        <div className="px-4 pb-4">
          {commentList}
          <CommentBox postId={post.id} />
        </div>
      </DrawerContent>
    </Drawer>
  ) : (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Comments</DialogTitle>
        </DialogHeader>
        {commentList}
        <CommentBox postId={post.id} />
      </DialogContent>
    </Dialog>
  );
};

export default CommentButton;
