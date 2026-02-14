import { FilePick } from "@/constants/TypeDTO";
import { URLReels, URLVideoUpload } from "@/constants/URLServer";
import { getCookie } from "@/hook/useCookie";
import useThemeColor from "@/hook/useThemeColor";
import { userActive } from "@/hook/useUserActive";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import BtnOnlyText from "../buttons/BtnOnlyText";
import BtnPickVideo from "../buttons/BtnPickVideo";
import ThemedText from "../ThemedText";
import LoaderIcon from "../utils/LoaderIcon";
import { goPrincipale } from "../utils/safeBack";

type Props = {
  video: FilePick | null;
  setVideo: any;
  nextBack: () => void;
  text: string;
  textVisible: boolean;
};
export default function UploadVideoBottomButton({
  video,
  setVideo,
  text,
  nextBack,
  textVisible,
}: Props) {
  const [status, setStatus] = useState("");
  const [isSend, setSend] = useState(false);

  const uploadVideo = async () => {
    if (!video) return;
    setSend(true);
    try {
      // Crée un objet FormData pour l'upload
      const formData = new FormData();
      formData.append("file", video as any);

      // Envoie le fichier au serveur
      fetch(URLVideoUpload(), {
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
        .then((a) => a.text())
        .then((a) => {
          if (!a.trim()) return;
          const data2 = new FormData();
          data2.append("content", text);
          data2.append("idUser", userActive.id.toString());
          const cookie = getCookie();
          data2.append("cookie", cookie);
          data2.append("uri", a);

          fetch(URLReels(), {
            method: "post",
            body: data2,
          })
            .then((a) => a.text())
            .then(() => {
              setSend(false);
              goPrincipale();
            })
            .catch((err) => setStatus(String(err.message)));
        })
        .catch((err) => setStatus(err));
    } catch (err: any) {
      setSend(false);
      setStatus("Erreur : " + err.message);
    }
  };

  const onnext = () => {
    if (textVisible) return uploadVideo();
    nextBack();
  };

  const onback = () => {
    if (!textVisible) return router.back();
    nextBack();
  };

  const theme = useThemeColor();
  return (
    <View style={[styles.container, { opacity: isSend ? 0.2 : 1 }]}>
      {isSend && (
        <View style={[styles.overflow, { backgroundColor: theme.grayWhite }]}>
          <LoaderIcon text="Encours d'envoye" />
        </View>
      )}
      <View style={styles.btnPlacement}>
        <BtnPickVideo setUri={setVideo}>
          <Ionicons name="folder-outline" size={20} />
        </BtnPickVideo>
        <BtnOnlyText
          isCenter={true}
          style={{ flex: 1 }}
          text="Voir le rendu"
          color="grayBackground"
          foreColor="grayDark"
          onPress={() =>
            router.push(
              `/video/display?uri=${encodeURIComponent(
                video?.uri ?? "",
              )}` as any,
            )
          }
        >
          <Ionicons name="eye-outline" size={20} color={theme.grayDark} />
        </BtnOnlyText>
      </View>
      {status && <ThemedText variant="body3">{status}</ThemedText>}
      <View style={styles.btnPlacement}>
        <BtnOnlyText
          onPress={onback}
          style={{ flex: 1, justifyContent: "center" }}
          text={textVisible ? "Retour" : "Annuler"}
          foreColor="tint"
          color="grayBackground"
        ></BtnOnlyText>
        <BtnOnlyText
          onPress={onnext}
          style={{ flex: 1, justifyContent: "center" }}
          text={textVisible ? "Envoyer" : "Suivant"}
          foreColor="grayBackground"
          color="tint"
        ></BtnOnlyText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  btnPlacement: {
    gap: 10,
    flexDirection: "row",
  },
  overflow: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 500,
  },
  container: {
    gap: 20,
  },
});
