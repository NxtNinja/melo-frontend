import { User } from "@directus/types";
import Image from "next/image";

interface Props {
  user: User;
}

const ProfileHeader = ({ user }: Props) => {
  return (
    <div className="flex items-center gap-6 px-4 py-6">
      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden">
        <Image
          src={
            user.avatar
              ? `${process.env.NEXT_PUBLIC_API_URL}/assets/${user.avatar}`
              : `https://avatar.iran.liara.run/public/boy?username=${user.first_name}`
          }
          alt="User avatar"
          width={40}
          height={40}
          unoptimized={true}
          className="rounded-full object-cover w-full h-full"
        />
      </div>
      <div className="flex-1">
        <h2 className="text-xl font-semibold">
          {user.first_name} {user.last_name}
        </h2>
        <p className="text-sm text-muted-foreground">
          {user.description || ""}
        </p>
        <div className="flex gap-6 mt-2 text-sm">
          <span>
            <strong>{user.posts.length}</strong>{" "}
            {user.posts.length > 1 ? "Posts" : "Post"}
          </span>
          <span>
            <strong>{user.followers.length}</strong>{" "}
            {user.followers.length > 1 ? "Followers" : "Follower"}
          </span>
          <span>
            <strong>{user.followings.length}</strong>{" "}
            {user.followings.length > 1 ? "Followings" : "Following"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
