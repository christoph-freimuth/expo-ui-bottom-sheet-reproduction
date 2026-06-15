import BottomSheet, { BottomSheetScrollView } from '@expo/ui/community/bottom-sheet';
import { Button, Host } from '@expo/ui';
import { StyleSheet, Text, View } from 'react-native';

import { useRef } from 'react';

export default function App() {
  const sheetRef = useRef<BottomSheet>(null);

  return (
    <View style={styles.container}>
      <Host matchContents>
        <Button label="Open sheet" onPress={() => sheetRef.current?.snapToIndex(0)} />
      </Host>

      <BottomSheet ref={sheetRef} snapPoints={['50%', '100%']} index={-1} enablePanDownToClose>
        <BottomSheetScrollView
          style={{ flex: 1 }}
          nestedScrollEnabled
          onLayout={event => {
            console.log('layout height', event.nativeEvent.layout.height);
          }}
          onContentSizeChange={(width, height) => {
            console.log('content height', height);
          }}
          onScroll={event => {
            console.log({
              y: event.nativeEvent.contentOffset.y,
              layoutHeight: event.nativeEvent.layoutMeasurement.height,
              contentHeight: event.nativeEvent.contentSize.height,
            });
          }}
          scrollEventThrottle={16}
        >
          {Array.from({ length: 70 }).map((_, index) => (
            <Text key={index}>Row {index}</Text>
          ))}
        </BottomSheetScrollView>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
