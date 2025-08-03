import React, { useEffect } from 'react';
import { View, Button, Text, Alert } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';

WebBrowser.maybeCompleteAuthSession();

export default function SignInScreen() {
  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: '439140654693-oacp5un1mb6b5bkdqr0mh175te98mr5t.apps.googleusercontent.com', // ✅ Web client ID
    redirectUri: 'https://auth.expo.io/@lilysoo/matcha_auth_test', // ✅ Hardcoded redirect URI
    scopes: ['profile', 'email'],
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const { authentication } = response;
      console.log('✅ Auth success:', authentication);
      Alert.alert('Success', `Access Token:\n${authentication.accessToken}`);
    } else if (response?.type === 'error') {
      console.log('❌ Auth error:', response);
      Alert.alert('Error', JSON.stringify(response));
    }
  }, [response]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ marginBottom: 20, fontSize: 18 }}>Google Sign-In</Text>
      <Button
        title="Sign in with Google"
        onPress={() => promptAsync()}
        disabled={!request}
      />
    </View>
  );
}




