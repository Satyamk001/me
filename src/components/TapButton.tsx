import { useRef, type ComponentProps } from "react";

// Touch browsers can suppress the next click after a fast horizontal swipe.
// Handle that tap on release while preserving keyboard and mouse activation.
export default function TapButton({ onPress, ...props }: Omit<ComponentProps<"button">,
  "onClick" | "onPointerDown" | "onPointerUp"> & { onPress: () => void }) {
  const handled = useRef(false);
  return (
    <button
      {...props}
      onPointerDown={() => { handled.current = false; }}
      onPointerUp={(event) => {
        if (event.pointerType !== "touch" || !event.isPrimary) return;
        handled.current = true;
        const target = document.elementFromPoint(event.clientX, event.clientY);
        if (event.currentTarget.contains(target)) onPress();
      }}
      onClick={(event) => {
        if (!handled.current || event.detail === 0) onPress();
      }}
    />
  );
}
