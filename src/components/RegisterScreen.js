import React, { useState } from 'react';
import { View, Text, TextInput,StyleSheet,ImageBackground,ActivityIndicator } from 'react-native';
import { registerUser } from './api/api';
import { Button } from 'react-native-paper';

export default function RegisterScreen({ navigation }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        // alert('hello world'+ username+ password+email );
        setLoading(true)
        try {
            await registerUser({username, email, password});
            setLoading(false)
            alert('Registration successful'); 
            navigation.navigate('Login');
        } catch (error) {
            // alert('Error during registration');
            setLoading(false)
            console.error(error.response?.data || error.message);
        alert(`Error during registration: ${error.response?.data || error.message}`);
        }
    };

    return (
             <ImageBackground 
                    source={require('../../assets/img/bg2.jpg')} 
                    style={styles.background}
                  >
        <View style={styles.container}>
            <Text style={styles.title}>Sign Up</Text>
            <TextInput
                style={styles.input}
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
            />
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            <Button mode="contained" onPress={handleRegister} style={[styles.button]} >
            {loading ? (
                  <Text> <ActivityIndicator size="large" color="#4CAF50" /> </Text>
            ):( <Text> Sign UP </Text>)}
                 
                 </Button>
        </View>
        </ImageBackground>
    );
}



const styles = StyleSheet.create({

    background: {
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center',  
        padding:20
      },

      title:{
        fontSize:30,
        fontWeight:900,
        textTransform:'uppercase',
        textAlign:'center',
        color:'#50c10b',
        padding:10,
        backgroundColor:'transparent'
    
      },
      
      
    container: {
        // flex: 1,
        padding: 20,
        backgroundColor: '#fff',
        height:'60%',
        display:'flex',
        justifyContent:'start',
        alignItems:'start',
        width:'100%',
        // padding:20,
        borderColor:'#000',
         boxShadow:'0 4px 8px #000'
    },

   

    heading: {
        display:'flex',
        justifyContent:'ceter',
        width:'100%',
        textAlign:'center',
        fontSize: 20,
        lineHeight:70,
        fontWeight:800,
        textTransform:'uppercase'
    },

    
    button: {
        marginTop: 20,
        width: '100%',
        padding: 10,
        backgroundColor:'#50c10b',
        color:'#fff'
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

    label:{
        padding:10,
        textAlign:'center',
        display:'flex',
        justifyContent:'start',
        alignItems:'stretch',
        gap:10
    }
});

