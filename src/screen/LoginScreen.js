import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet,ImageBackground } from 'react-native';
import Animated, { Layout, FadeIn, FadeOut } from 'react-native-reanimated';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // API call for login
    fetch('http://127.0.0.1:8000/login/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.message) {
          navigation.navigate('Tasks');
        } else {
          alert(data.error);
        }
      });
  };

  return (
    <ImageBackground 
    source={require('../../assets/img/bg.jpg')} 
    style={styles.background}
  >
    <Animated.View style={styles.container}
    entering={FadeIn}
    exiting={FadeOut}
    layout={Layout.springify()}>
      <Text style={styles.heading}>Login</Text>
      <View  style={styles.box}>
      <TextInput style={[styles.input, styles.multiline]} placeholder="Username" onChangeText={setUsername} value={username} />
      <TextInput  style={[styles.input, styles.multiline]} placeholder="Password" secureTextEntry onChangeText={setPassword} value={password}  />
      <Button title="Login" onPress={handleLogin}  style={[styles.button]} />
      <Text style={[styles.label]}>don't have account? 
      <Text style={[styles.signup]}
        title=""
        onPress={() => {
          // Redirect to the Details screen
          navigation.navigate('Register');
        }}
      > signup </Text>
      </Text>
      </View>
    </Animated.View>
    </ImageBackground>
  );
}


const styles = StyleSheet.create({

    background: {
        flex: 1,  // Ensure the background covers the whole screen
        justifyContent: 'center',  // Center content vertically
        alignItems: 'center',  // Center content horizontally
        // backgroundColor:'#000'
      },
      
    container: {
        // flex: 1,
        padding: 20,
        backgroundColor: '#00000042',
        height:'100%',
        display:'flex',
        justifyContent:'start',
        alignItems:'start',
        width:'100%',
    },

    signup:{
        backgroundColor:'transparent',
        cursor:'pointer',
        color:'#00f'

    },

    heading: {
        // flex: 1,
        // padding: 20,
        backgroundColor: '#1a73e8cf',
        display:'flex',
        justifyContent:'ceter',
        width:'100%',
        textAlign:'center',
        fontSize: 20,
        lineHeight:70,
        fontWeight:800,
        textTransform:'uppercase'
    },

    box: {
        padding: 20,
        backgroundColor: '#fffffff6',
        height:'auto',
        width:'100%',
        boxShadow:'0 2px 14px #0a0a0ab5'
    },


    input: {
        borderBottomWidth: 1,
        borderColor: '#ddd',
        marginBottom: 20,
        padding: 10,
        width:'100%',
        fontSize:14,
        color:'#000'
    },

    button: {
        padding: 10,
        width:'100%',
        fontSize:14,
    },

    multiline: {
        height:50,
    },

    label:{
        padding:10,
        textAlign:'center',
        display:'flex',
        justifyContent:'start',
        alignItems:'stretch',
        gap:10
    }
});
