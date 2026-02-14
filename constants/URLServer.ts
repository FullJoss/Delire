import { getCookie } from "@/hook/useCookie";
import { userActive } from "@/hook/useUserActive";

// export let ipserver = "192.168.43.239:8080";
// export let ipserver = "192.168.137.1:8080";
export let ipserver = "genzmada.duckdns.org";
export let BaseUrl = "https://" + ipserver;

export const setBaseURL = (value: string) => (BaseUrl = value);
export const setIpServer = (value: string) => (ipserver = value);

export const URLAllPost = () => `${BaseUrl}/api/post`;
export const URLAllUser = () => `${BaseUrl}/api/persone`;
export const URLUserSet = () => `${BaseUrl}/api/persone/set`;
export const URLConnect = () => `${BaseUrl}/api/persone/connect`;
export const URLReonnect = () => `${BaseUrl}/api/persone/reconnect`;
export const URLImage = () => `${BaseUrl}/api/image`;
export const URLChatCity = () => `${BaseUrl}/api/chatcity`;
export const URLVideo = () => `${BaseUrl}/api/video`;
export const URLVideoUpload = () => `${BaseUrl}/api/video/upload`;
export const URLReels = () => `${BaseUrl}/api/reels`;
export const URLReelsFeed = (page: number, size: number) =>
  `${BaseUrl}/api/reels/author?id=${userActive.id}&cookie=${getCookie()}&page=${page}&size=${size}`;
export const URLAllChat = (id: number, page: number, size: number) =>
  `${BaseUrl}/api/conversation?id=${id}&cookie=${getCookie()}&page=${page}&size=${size}`;
export const URLPost = (id: number, page: number = 10, size: number = 0) =>
  `${`${URLAllPost()}/author?id=${id}&cookie=${getCookie()}&page=${page}&size=${size}`}`;
export const URLFollowers = (id: number) =>
  `${URLAllUser()}/followers?id=${id}`;
export const URLFollowing = (id: number) =>
  `${URLAllUser()}/following?id=${id}`;
export const URLOtherUser = (id: number) => `${URLAllUser()}/other?id=${id}`;
export const URLPostLike = (idPost: number, idUser: number) =>
  `${URLAllPost()}/like?idPost=${idPost}&idUser=${idUser}&cookie=${getCookie()}`;
export const URLActionUnfollow = (from: number, to: number) =>
  `${URLAllUser()}/action/unfollow?from=${from}&to=${to}&cookie=${getCookie()}`;
export const URLActionFollow = (from: number, to: number) =>
  `${URLAllUser()}/action/follow?from=${from}&to=${to}&cookie=${getCookie()}`;

export const URLCommentReels = (idPost: number, page: number, size: number) =>
  `${BaseUrl}/api/comment/reels?idUser=${
    userActive.id
  }&idReels=${idPost}&page=${page}&cookie=${getCookie()}&size=${size}`;

export const URLComment = (idPost: number, page: number, size: number) =>
  `${BaseUrl}/api/comment?idUser=${
    userActive.id
  }&idPost=${idPost}&page=${page}&cookie=${getCookie()}&size=${size}`;

export const URLCommentNew = (idPost: number, content: string) =>
  `${BaseUrl}/api/comment/new?idUser=${
    userActive.id
  }&idPost=${idPost}&cookie=${getCookie()}&content=${content}`;

export const URLCommentNewReels = (idReels: number, content: string) =>
  `${BaseUrl}/api/comment/newReels?idUser=${
    userActive.id
  }&idReels=${idReels}&cookie=${getCookie()}&content=${content}`;

export const URLChatStart = (id2: number, page: number, size: number) =>
  `${BaseUrl}/api/conversation/start?id1=${
    userActive.id
  }&id2=${id2}&cookie=${getCookie()}&page=${page}&size=${size}`;
export const URLChatStartFirst = (id2: number) =>
  `${BaseUrl}/api/conversation/get?id1=${
    userActive.id
  }&id2=${id2}&cookie=${getCookie()}`;
export const URLChatSend = (chatId: number, msg: string) =>
  `${BaseUrl}/api/conversation/send?idUser=${userActive.id}&idChat=${chatId}&msg=${msg}`;
export const URLChatCityNew = `${URLChatCity()}/new`;
export const URLChatCityNewImage = `${URLChatCity()}/newImage`;
export const URLChatCitySend = `${URLChatCity()}/send`;
export const URLChatCitySendImage = `${URLChatCity()}/sendImage`;
export const URLChatCityAll = `${URLChatCity()}/all`;
export const URLChatCityAt = (id: number, page: number, size: number) =>
  `${URLChatCity()}?id=${id}&idUser=${
    userActive.id
  }&cookie=${getCookie()}&page=${page}&size=${size}`;

export const URLChatCityJoin = (idChat: number) =>
  `${BaseUrl}/api/chatcity/join?idUser=${
    userActive.id
  }&cookie=${getCookie()}&idChat=${idChat}`;

export const URLReelsLike = (idReels: number) =>
  `${URLReels()}/like?idPost=${idReels}&idUser=${
    userActive.id
  }&cookie=${getCookie()}`;

export const URLGetMsgPrvt = (idOther: number, page: number, size: number) =>
  `${BaseUrl}/api/conversation/msg?idUser=${
    userActive.id
  }&idOther=${idOther}&cookie=${getCookie()}&page=${page}&size=${size}`;

export const URLGetRoomsBid = `${BaseUrl}/api/bid`;

export const URLGetRoomsItemsBid = (page: number, size: number) =>
  `${BaseUrl}/api/bid?idUser=${
    userActive.id
  }&cookie=${getCookie()}&page=${page}&size=${size}`;
