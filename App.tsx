import { useRef, useState } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';

function FadeThen({ target, keyed }: { target: number; keyed?: boolean }) {
  const fade = useRef(new Animated.Value(1)).current;
  const [fading, setFading] = useState(false);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
      <Animated.View
        key={keyed ? String(fading) : undefined}
        style={{ width: 60, height: 60, backgroundColor: '#8e24aa', opacity: fading ? fade : target }}
      />
      <Pressable
        onPress={() => {
          fade.setValue(1);
          setFading(true);
          Animated.timing(fade, { toValue: 0.2, duration: 200, useNativeDriver: true }).start(() =>
            setFading(false),
          );
        }}
      >
        <Text>{`${keyed ? 'Keyed: ' : ''}Fade, then ${target}`}</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 16, gap: 24 }}>
      <FadeThen target={0.6} />
      <FadeThen target={1} />
      <FadeThen target={1} keyed />
    </View>
  );
}
