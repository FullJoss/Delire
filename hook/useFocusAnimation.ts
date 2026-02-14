import { useEffect, useState } from "react";

export const useFocusAnimation = (inputRef: any) => {
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const handleFocus = () => {
      setIsFocused(true);
    };

    const handleBlur = () => {
      setIsFocused(false);
    };

    const currentRef = inputRef.current;

    if (currentRef) {
      currentRef.addEventListener("focus", handleFocus);
      currentRef.addEventListener("blur", handleBlur);
    }

    return () => {
      if (currentRef) {
        currentRef.removeEventListener("focus", handleFocus);
        currentRef.removeEventListener("blur", handleBlur);
      }
    };
  }, [inputRef]);

  return isFocused;
};
