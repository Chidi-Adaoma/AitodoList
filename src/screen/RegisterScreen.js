import React, { useState } from 'react';
import { View, TextInput, Button, Text,StyleSheet } from 'react-native';

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    fetch('http://127.0.0.1:8000/register/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.message) {
          alert(data.message);
          navigation.navigate('Login');
        } else {
          alert(data.error);
        }
      });
  };

  return (
    <View>
      <Text style={styles.heading}>Register</Text>
      <View  style={styles.box}>
      <TextInput placeholder="Username" onChangeText={setUsername} value={username} style={[styles.input, styles.multiline]} />
      <TextInput placeholder="Password" secureTextEntry onChangeText={setPassword} value={password} style={[styles.input, styles.multiline]} />
      <Button title="Register" onPress={handleRegister} style={[styles.button]}/>
      </View>
    </View>
  );
}




const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
        height:'100%',
        display:'flex',
        justifyContent:'start',
        alignItems:'start',
        width:'100%'
    },

    signup:{
        backgroundColor:'transparent',
        cursor:'pointer',
        color:'#00f'

    },

    heading: {
        // flex: 1,
        // padding: 20,
        backgroundColor: '#fff',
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
        backgroundColor: '#00000000',
        height:'auto',
        width:'100%',
        boxShadow:'0 2px 14px #eee'
    },


    input: {
        borderBottomWidth: 1,
        borderColor: '#ddd',
        marginBottom: 20,
        padding: 10,
        width:'100%',
        fontSize:14,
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