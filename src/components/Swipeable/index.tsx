import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";

interface SwipeableProps {
  children: React.ReactNode;
  actions: () => React.ReactNode;
}

export const SwipeableComponent = ({ children, actions }: SwipeableProps) => {
  return (
    <Swipeable renderRightActions={actions} enableTrackpadTwoFingerGesture>
      {children}
    </Swipeable>
  );
};
