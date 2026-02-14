import React, { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, View, ViewStyle } from "react-native";

type Props = {
  selected: number;
  children: React.JSX.Element[];
};

export default function ScrollHorz({ selected, children }: Props) {
  const prev = children[0];
  const next = children[1];
  const init = children[2];

  const wscreen = Dimensions.get("window").width;

  const translateX = useRef(new Animated.Value(0)).current;
  const translateXNext = useRef(new Animated.Value(wscreen)).current;
  const translateXFinal = useRef(new Animated.Value(-wscreen)).current;

  const opacityX = useRef(new Animated.Value(1)).current;
  const opacityXNext = useRef(new Animated.Value(0)).current;
  const opacityXFinal = useRef(new Animated.Value(0)).current;

  const [localI, setLocalI] = useState(selected);

  useEffect(() => {
    const w = [wscreen, 0, -wscreen];
    let i = selected % 3;
    let inext = (selected + 1) % 3;
    let ifinal = (selected + 2) % 3;

    const isleft = selected < localI;

    go(translateX, w[i], isleft);
    go(translateXNext, w[inext], isleft);
    go(translateXFinal, w[ifinal], isleft);
    goOpacity(opacityX, w[i]);
    goOpacity(opacityXNext, w[inext]);
    goOpacity(opacityXFinal, w[ifinal]);
    setLocalI(selected);
  }, [selected]);

  const go = (a: Animated.Value, next: number, isleft = false) => {
    if ((next === -wscreen && !isleft) || (next === wscreen && isleft))
      a.setValue(next);
    else
      Animated.timing(a, {
        toValue: next,
        duration: 250,
        useNativeDriver: true,
      }).start();
  };
  const goOpacity = (a: Animated.Value, next: number) => {
    Animated.timing(a, {
      toValue: next === 0 ? 1 : 0,
      duration: next === 0 ? 900 : 100,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={{ flex: 1, flexDirection: "row" }}>
      {prev && (
        <Animated.View
          style={[style, { transform: [{ translateX }], opacity: opacityX }]}
        >
          {prev}
        </Animated.View>
      )}
      <Animated.View
        style={[
          style,
          {
            transform: [{ translateX: translateXNext }],
            opacity: opacityXNext,
          },
        ]}
      >
        {init}
      </Animated.View>
      {next && (
        <Animated.View
          style={[
            style,
            {
              transform: [{ translateX: translateXFinal }],
              opacity: opacityXFinal,
            },
          ]}
        >
          {next}
        </Animated.View>
      )}
    </View>
  );
}

const style = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
} satisfies ViewStyle;
