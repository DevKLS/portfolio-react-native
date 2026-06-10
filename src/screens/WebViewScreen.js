import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';

export default function WebViewScreen({ route }) {
 
  const { url } = route.params || { url: 'https://github.com/DevKLS' };

  return (
    <View style={styles.container}>
      <WebView 
        source={{ uri: url }} 
        startInLoadingState={true}
        renderLoading={() => (
          <ActivityIndicator 
            color="#3b82f6" 
            size="large" 
            style={styles.loading} 
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2937',
  },
  loading: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -20 }],
  },
});