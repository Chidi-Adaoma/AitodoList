import React, { useState } from 'react';
import { View, Text, TextInput,  StyleSheet,ImageBackground,ActivityIndicator } from 'react-native';
import { Button } from 'react-native-paper';
import { loginUser } from './api/api';
import { storeToken,storerefreshToken } from './utils/storage';

export default function LoginScreen({ navigation }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        setLoading(true)
        try {
            const response = await loginUser({ username, password });
            storeToken(response.data.access);
            storerefreshToken(response.data.refresh)
            setLoading(false)
            navigation.navigate('TaskList');
        } catch (error) {
            setLoading(false)
            alert('Invalid credentials');
        }
    };

    return (
         <ImageBackground 
            source={require('../../assets/img/bg.jpg')} 
            style={styles.background}
          >
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

             <View  style={styles.box}>
            <TextInput
                 style={[styles.input, styles.multiline]}
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
            />
            <TextInput
                 style={[styles.input, styles.multiline]}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            <Button mode="contained" onPress={handleLogin} style={[styles.button]} >
            {loading ? (
                  <Text> <ActivityIndicator size="large" color="#4CAF50" /> </Text>
            ):( <Text> Sign In </Text>)}
                 
                 </Button>
            <Text style={[styles.label]}>don't have account? 
                  <Text style={[styles.signup]}
                    title=""
                    onPress={() => {
                      navigation.navigate('Register');
                    }}
                  > signup
                   </Text>
                   </Text>
           
            </View>
        </View>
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

      title:{
        fontSize:30,
        fontWeight:900,
        textTransform:'uppercase',
        textAlign:'center',
        color:'#fff',
        padding:10,
        backgroundColor:'#000'
    
      },
      
    container: {
        // flex: 1,
        padding: 20,
        backgroundColor: '#00000042',
        height:'100%',
        display:'flex',
        justifyContent:'center',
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

    // button: {
    //     padding: 10,
    //     width:'100%',
    //     fontSize:14,
    // },

    button: {
        marginTop: 20,
        width: '100%',
        padding: 0,
        backgroundColor:'#50c10b',
        color:'#fff'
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
