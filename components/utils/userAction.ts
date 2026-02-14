import { MessageDTO } from "@/constants/TypeDTO";
import {
  BaseUrl,
  ipserver,
  URLAllPost,
  URLChatCityAt,
  URLConnect,
  URLGetMsgPrvt,
  URLGetRoomsBid,
  URLGetRoomsItemsBid,
  URLImage,
  URLReonnect,
  URLUserSet,
} from "@/constants/URLServer";
import { getCookie } from "@/hook/useCookie";
import { setUserActive, userActive } from "@/hook/useUserActive";
import { Client } from "@stomp/stompjs";
import { Alert } from "react-native";

export const connectUser = async (id: number, pswd: string) => {
  const data = new FormData();
  data.append("idUser", id.toString());
  data.append("pswd", pswd);

  return fetch(URLConnect(), {
    method: "post",
    body: data,
  });
};

export const reconnectUser = async (id: number, cookie: string) => {
  const data = new FormData();
  data.append("idUser", id.toString());
  data.append("cookie", cookie);

  return fetch(URLReonnect(), {
    method: "post",
    body: data,
  });
};

export const postedUser = async (
  title: string,
  content: string,
  imageUri: string,
) => {
  const formData = new FormData();
  formData.append("idUser", userActive.id.toString());
  formData.append("content", content);
  formData.append("title", title);
  formData.append("cookie", getCookie());
  formData.append("image", {
    uri: imageUri,
    name: "a.jpg",
    type: "image/jpeg",
  } as any);

  return fetch(URLAllPost(), {
    method: "post",
    headers: { "Content-Type": "multipart/form-data" },
    body: formData,
  });
};

export const setUser = async (
  name: string,
  bio: string,
  city: string,
  tel: string,
  image: string,
  setImage: any,
) => {
  const dataForm = new FormData();
  dataForm.append("name", name);
  dataForm.append("bio", bio);
  dataForm.append("city", city);
  dataForm.append("tel", tel);
  dataForm.append("idUser", userActive.id.toString());
  dataForm.append("cookie", getCookie());

  let imageUri = userActive.imagePath;
  if (image != BaseUrl + userActive.imagePath) {
    const imgData = new FormData();
    imgData.append("id", userActive.id.toString());
    imgData.append("cookie", getCookie());
    imgData.append("image", {
      name: "e.png",
      type: "image/png",
      uri: image,
    } as any);

    const resp = await fetch(URLImage(), {
      method: "post",
      body: imgData,
    });

    imageUri = await resp.text();
  }

  dataForm.append("image", imageUri);

  return fetch(URLUserSet(), {
    method: "post",
    body: dataForm,
  })
    .then(() => {
      setUserActive({
        id: userActive.id,
        name: name,
        bio: bio,
        city: city,
        phoneNumber: tel,
        imagePath: imageUri,
        status: true,
      });
    })
    .catch((e) => Alert.alert("Erreur", String(e)));
};

export const loadMessageCity = async (
  id: number,
  page: number,
  size: number,
  setListMsg: React.Dispatch<React.SetStateAction<MessageDTO[]>>,
  setFinished: React.Dispatch<React.SetStateAction<boolean>>,
  setPage: React.Dispatch<React.SetStateAction<number>>,
) => {
  try {
    const url = URLChatCityAt(id, page, size);
    const response = await fetch(url);
    const data = await response.json();

    if (data.content.length == 0) {
      setFinished(true);
      return;
    }

    setPage((prev) => prev + 1);

    setListMsg((prev) => [...prev, ...data.content.reverse()]);
  } catch (r: any) {
    Alert.alert(r.toString());
  }
};

export const sendChatMP = (
  msg: string,
  idConversation: number,
  url: string | null,
  ws?: Client,
) => {
  if (ws == null || !msg.trim()) return;
  const dataForm = {
    idAuthor: userActive.id,
    cookie: getCookie(),
    content: msg,
    idConv: idConversation,
    url: url,
  };

  ws.publish({
    destination: "/app/chat.sendMessage",
    body: JSON.stringify(dataForm),
  });
};

export const getMessagesPrivate = async (idOther: number, page: number) => {
  const data = await fetch(URLGetMsgPrvt(idOther, page, 10));
  return await data.json();
};

export const firstConnect = (userId: number) => {
  const client = new Client({
    // Remplace par ton IP locale (pas localhost sur mobile !)
    brokerURL: `wss://${ipserver}/ws/websocket/?userId=${userId}`,

    debug: function (str) {
      console.log(str);
    },

    onConnect: () => {
      console.log("Connecté !");
    },

    onStompError: (frame) => {
      console.error("Erreur STOMP : " + frame.headers["message"]);
    },
  });

  return client;
};

export const getRoomBid = async (page: number, size: number) => {
  try {
    const resultat = await fetch(URLGetRoomsItemsBid(page, size));
    return await resultat.json();
  } catch (error) {
    throw new Error(
      "Erreur lors de la récupération des salles d'enchères : " + error,
    );
  }
};

export const createItemBid = async (
  name: string,
  desc: string,
  price: string,
  image: string,
) => {
  try {
    let formData = new FormData();
    formData.append("id", userActive.id.toString());
    formData.append("cookie", getCookie());
    formData.append("image", {
      name: "bid.png",
      type: "image/png",
      uri: image,
    } as any);
    const dataImg = await fetch(URLImage(), {
      method: "POST",
      body: formData,
    });
    const imgPathServer = await dataImg.text();

    formData = new FormData();

    formData.append("idUser", userActive.id.toString());
    formData.append("cookie", getCookie());
    formData.append("name", name);
    formData.append("desc", desc);
    formData.append("amountInit", price);
    formData.append("urls", imgPathServer);

    const create = await fetch(URLGetRoomsBid, {
      method: "POST",
      body: formData,
    });
    return create;
  } catch (error) {
    throw new Error("Error lors de la création de l'item");
  }
};
