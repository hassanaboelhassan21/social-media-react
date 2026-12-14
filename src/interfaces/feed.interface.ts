export interface UserInterface {
  _id: string;
  name: string;
  photo?: string;
}

export interface PostInterface {
  _id: string;
  body?: string;
  image?: string;
  user: UserInterface;
  createdAt: string;
    likes?: (string | { _id: string })[];
  likesCount?: number;
  commentsCount?: number;
}

export interface FeedRes {
  success: boolean;
  message: string;
  data: {
    posts: PostInterface[];
  };
}
export interface PostRes {
  success: boolean;
  message: string;
  data: {
    post: PostInterface;
  };
}

export interface CommentInterface {
  _id: string;
  content: string;
  commentCreator?: UserInterface;
  createdAt: string;
}

export interface CommentsRes {
  success: boolean;
  message: string;
  data: {
    comments: CommentInterface[];
  };
}
export interface ProfileUser extends UserInterface {
  email?: string;
  gender?: string;
  dateOfBirth?: string;
}

export interface ProfileRes {
  success: boolean;
  message: string;
  data: {
    user: ProfileUser;
  };
}
