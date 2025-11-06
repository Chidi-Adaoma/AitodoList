import React from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView,ImageBackground } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Button } from 'react-native-paper';

export default function OnboardingScreen({ navigation }){
  return (
    <SafeAreaView style={styles.container}>
      <Image source={require('../../assets/img/ai.webp')}  style={styles.image} />
      <Text style={styles.title}> AI Powered To-Do List</Text>
      <Text style={styles.description}>
        Stay organized and prioritize tasks with the power of AI! 
        This app helps you to manage your tasks and get reminders for important deadlines and high priority tasks.
      </Text>
      <Button mode="contained" onPress={() => navigation.navigate('Login')} style={styles.button}>
        Get Started
      </Button>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({

    splashContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#fff',
    },
    splashImage: {
     height:'30%',
     width:'90%',
    },

    box:{
        height:"200px",
        width:'90%',
        background:'red',
        padding:200
    },

    loader:{
        position:'fixed',
        bottom:'0',
        height:'15%'

    },
    
    background: {
        flex: 1,  
      },

    splashText: {
      fontSize: 30,
      fontWeight: '900',
      color: '#50c10b',
      marginTop: 20,
    },
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
      backgroundColor: '#fff',
    },
    image: {
      width: '100%',
      height: 300,
    //   marginBottom: 20,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 10,
      color: '#50c10b',
    },
    description: {
      fontSize: 16,
      textAlign: 'center',
      marginBottom: 20,
      color: '#555',
    },
    button: {
      marginTop: 20,
      width: '60%',
      padding: 2,
      backgroundColor:'#50c10b'
    },
  });