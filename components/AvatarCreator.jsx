import React from 'react';
import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function AvatarCreator({ onAvatarCreated }) {
  const handleMessage = (event) => {
    try {
      const json = JSON.parse(event.nativeEvent.data);
      if (json.source === 'readyplayerme' && json.eventName === 'v1.avatar.exported') {
        onAvatarCreated(json.data.url); // returns .glb URL
      }
    } catch (e) {}
  };

  return (
    <WebView
      source={{ uri: 'https://YOUR_SUBDOMAIN.readyplayer.me/avatar?frameApi' }}
      style={styles.webview}
      onMessage={handleMessage}
      javaScriptEnabled
      injectedJavaScript={`
        window.addEventListener('message', (e) => {
          window.ReactNativeWebView.postMessage(JSON.stringify(e.data));
        });
        true;
      `}
    />
  );
}

const styles = StyleSheet.create({
  webview: { flex: 1 },
});