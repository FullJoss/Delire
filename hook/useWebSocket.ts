import { ipserver } from "@/constants/URLServer";
import { Client } from "@stomp/stompjs";
import { Alert } from "react-native";

export function useWebSocket(
  url: string,
  onreceive: (a: any) => void,
  onstart?: () => void,
) {
  const stompClient = new Client({
    brokerURL: `wss://${ipserver}/ws/websocket/`,
    forceBinaryWSFrames: true,
    appendMissingNULLonIncoming: true,
    reconnectDelay: 500,
    onConnect: () => {
      onstart && onstart();
      stompClient.subscribe(url, onreceive);
    },
    onStompError(frame) {
      Alert.alert(frame.toString());
    },
  });

  stompClient.activate();

  return stompClient;
}
