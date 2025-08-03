"use client";

import withAuth from "@/lib/withAuth";
import ProfileHeader from "@/components/profile/profile-header";
import PostGrid from "@/components/profile/post-grid";
import { User } from "@directus/types";

interface Props {
  user: User;
}

const ProfilePage = ({ user }: Props) => {
  console.log(user);

  return (
    <main className="max-w-3xl mx-auto w-full">
      <ProfileHeader user={user} />
      <PostGrid posts={user.posts} />
    </main>
  );
};

export default withAuth(ProfilePage);
