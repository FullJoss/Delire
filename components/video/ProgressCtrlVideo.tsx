// ProgressBar.tsx
// Composant TypeScript autonome : barre de progression contrôlable (tap + drag)
// Props : positionMillis, durationMillis, onSeek, onSeekStart, onSeekComplete, options visuelles.

import React, { useEffect, useRef, useState } from "react";
import {
  GestureResponderEvent,
  LayoutChangeEvent,
  PanResponder,
  PanResponderGestureState,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

interface ProgressBarProps {
  /** position actuelle en millisecondes (fourni par la vidéo) */
  positionMillis: number;
  /** durée totale en millisecondes (fourni par la vidéo) */
  durationMillis: number;
  /** callback appelé quand l'utilisateur demande un seek (tap ou release après drag) */
  onSeek?: (millis: number) => void | Promise<void>;
  /** appelé au début du drag */
  onSeekStart?: () => void;
  /** appelé à la fin du seek (millis final) */
  onSeekComplete?: (millis: number) => void;
  /** hauteur de la barre (px) */
  barHeight?: number;
  /** taille du knob (poignée) en px */
  knobSize?: number;
  /** afficher le temps (position / durée) */
  showTime?: boolean;
  /** style additionnel pour le conteneur */
  style?: ViewStyle;
  isVisible: boolean;
}

export default function ProgressCtrlVideo({
  isVisible,
  positionMillis,
  durationMillis,
  onSeek,
  onSeekStart,
  onSeekComplete,
  barHeight = 6,
  knobSize = 14,
  showTime = false,
  style,
}: ProgressBarProps) {
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const [isSeeking, setIsSeeking] = useState<boolean>(false);
  const [seekMillis, setSeekMillis] = useState<number>(0);

  // refs pour éviter les closures obsolètes dans PanResponder
  const containerWidthRef = useRef<number>(0);
  const durationRef = useRef<number>(durationMillis);
  const seekMillisRef = useRef<number>(seekMillis);

  useEffect(() => {
    containerWidthRef.current = containerWidth;
  }, [containerWidth]);

  useEffect(() => {
    durationRef.current = durationMillis;
  }, [durationMillis]);

  useEffect(() => {
    seekMillisRef.current = seekMillis;
  }, [seekMillis]);

  // Calculer la position ms depuis une coordonnée X relative au container
  const millisFromX = (x: number): number => {
    const w = containerWidthRef.current || 0;
    const dur = durationRef.current || 0;
    if (w <= 0 || dur <= 0) return 0;
    const clampedX = Math.max(0, Math.min(w, x));
    return (clampedX / w) * dur;
  };

  // PanResponder : drag pour scrub
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: (evt: GestureResponderEvent) => {
        if ((durationRef.current ?? 0) <= 0 || containerWidthRef.current <= 0)
          return;
        setIsSeeking(true);
        onSeekStart?.();
        const ms = millisFromX(evt.nativeEvent.locationX);
        setSeekMillis(ms);
      },

      onPanResponderMove: (
        evt: GestureResponderEvent,
        _gestureState: PanResponderGestureState
      ) => {
        if ((durationRef.current ?? 0) <= 0 || containerWidthRef.current <= 0)
          return;
        const ms = millisFromX(evt.nativeEvent.locationX);
        setSeekMillis(ms);
      },

      onPanResponderRelease: async () => {
        const ms = seekMillisRef.current ?? 0;
        setIsSeeking(false);
        try {
          await onSeek?.(ms);
        } finally {
          onSeekComplete?.(ms);
        }
      },

      onPanResponderTerminate: async () => {
        const ms = seekMillisRef.current ?? 0;
        setIsSeeking(false);
        try {
          await onSeek?.(ms);
        } finally {
          onSeekComplete?.(ms);
        }
      },

      onPanResponderTerminationRequest: () => true,
    })
  ).current;

  // Tap-to-seek
  const handlePress = async (evt: GestureResponderEvent) => {
    if (containerWidth <= 0 || durationMillis <= 0) return;
    const ms = millisFromX(evt.nativeEvent.locationX);
    setSeekMillis(ms);
    setIsSeeking(false);
    await onSeek?.(ms);
    onSeekComplete?.(ms);
  };

  // layout container
  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    setContainerWidth(w);
    containerWidthRef.current = w;
  };

  // position actuelle à afficher (si en train de seek, prendre seekMillis)
  const displayMillis = isSeeking ? seekMillis : positionMillis;
  const progress =
    durationMillis > 0
      ? Math.max(0, Math.min(1, displayMillis / durationMillis))
      : 0;
  const fillWidth = containerWidth * progress;
  const knobLeft = Math.max(
    0,
    Math.min(containerWidth - knobSize, fillWidth - knobSize / 2)
  );

  // format mm:ss
  const formatTime = (ms: number) => {
    if (!ms || ms <= 0 || isNaN(ms)) return "00:00";
    const totalSec = Math.floor(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${min.toString().padStart(2, "0")}:${sec
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      style={[
        styles.wrapper,
        style,
        { height: knobSize + (showTime ? 20 : 10), opacity: isVisible ? 1 : 0 },
      ]}
      {...panResponder.panHandlers}
      onPress={handlePress}
    >
      <View>
        <View style={styles.barOuter} onLayout={onLayout}>
          <View
            style={[
              styles.barBackground,
              { height: barHeight, borderRadius: barHeight / 2 },
            ]}
          />
          <View
            style={[
              styles.barFill,
              {
                width: fillWidth,
                height: barHeight,
                borderRadius: barHeight / 2,
              },
            ]}
          />
          {/* knob */}
          <View
            pointerEvents="none"
            style={[
              styles.knob,
              {
                width: knobSize,
                height: knobSize,
                borderRadius: knobSize / 2,
                left: knobLeft,
              },
            ]}
          />
        </View>

        {showTime && (
          <View style={styles.timeRow}>
            <Text style={styles.timeText}>{formatTime(displayMillis)}</Text>
            <Text style={styles.timeText}>{formatTime(durationMillis)}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    justifyContent: "center",
    bottom: 0,
    left: 10,
    right: 10,
  },
  barOuter: {
    width: "100%",
    justifyContent: "center",
  },
  barBackground: {
    position: "absolute",
    left: 0,
    right: 0,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  barFill: {
    position: "absolute",
    left: 0,
    backgroundColor: "white",
  },
  knob: {
    position: "absolute",
    backgroundColor: "white",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 1,
  },
  timeRow: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timeText: {
    color: "white",
    fontSize: 12,
  },
});
