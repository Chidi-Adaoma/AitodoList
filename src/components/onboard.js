import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ImageBackground,
  Animated,
} from 'react-native';

export default function SplashScreenComponent({ navigation }) {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
  
    Animated.timing(progressAnim, {
      toValue: 1, // Full progress
      duration: 7000, // 7 seconds
      useNativeDriver: false, 
    }).start(() => {
      navigation.navigate('Onboarding');
    });
  }, [navigation]);


  const widthInterpolation = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.splashContainer}>
      <View style={styles.box}>
        <ImageBackground
          source={require('../../assets/img/aimm.jpg')}
          style={styles.splashImage}
        />
      </View>
      <View style={styles.splashwrap}>
      <Text style={styles.splashText}> AI POWERED TO DO LIST </Text>
      <Text style={styles.description}>
            Bringing efficiency to your task
            </Text>

            <Animated.View style={[styles.progressBar, { width: widthInterpolation }]} />
            </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  splashImage: {
    height: '100%',
    width: '100%',
  },
  box: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
   
  },
  splashwrap:{
    position:'absolute',
    padding:20,
    marginTop: 20,
   
  },
  splashText: {
    fontSize: 25,
    fontWeight: '900',
    color: '#50c10b',
    marginTop: 100,
    textAlign:'center',
  },

  description:{
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
    marginTop: 0,
    fontStyle:'italic',
    textAlign:'center',
    marginBottom:20
    

  },

  progressBar: {
    marginTop: 20,
    height: 10,
    backgroundColor: '#50c10b',
    borderRadius: 5,
    width: '0%', 
   
  },
});
