export type Person = {
  id: number;
  name: string;
  city: string;
  imagePath: string;
  phoneNumber: string;
  status: boolean;
  bio: string;
};

export type Conversation = {
  id: number;
  author: Person;
  other: Person;
  lastMsg: string;
  lastIsAuthor: boolean;
  online: boolean;
  onlineTime: Date;
};

export type ResMessageDTO = {
  idMsg: number;
  idAuthor: number;
  content: string;
  url: string;
  date: Date;
};

export type FilePick = {
  uri: string;
  type: string;
  name: string;
};

export type Reels = {
  id: number;
  author: Person;
  uri: string;
  likeCount: number;
  commentCount: number;
  date: any;
  content: string;
  liked: boolean;
};

export type ChatCity = {
  id: number;
  name: string;
  urlImage: string;
  member: Person[];
  date: Date;
  idCreator: number;
};

export type MessageDTO = {
  id: number;
  idAuthor: number;
  content: String;
  url: string;
  date: Date;
};

export type PostDTO = {
  id: number;
  title: string;
  content: string;
  likeCount: number;
  author: Person;
  commentCount: number;
  imagePath: string;
  likedByUser: boolean;
  date: string;
};

export type CommentDTO = {
  id: number;
  content: string;
  date: Date;
  author: Person;
};

export type ItemBidDTO = {
  id: number;
  name: string;
  description: string;
  ammount: number;
  amountInit: number;
  author: Person;
  urlImg: string[];
};
