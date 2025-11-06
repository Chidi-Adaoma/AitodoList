import AsyncStorage from '@react-native-async-storage/async-storage';

export const storeToken = async (token) => {
    try {
        await AsyncStorage.setItem('userToken', token);
    } catch (e) {
        console.error(e);
    }
};

export const getToken = async () => {
    try {
        return await AsyncStorage.getItem('userToken');
    } catch (e) {
        console.error(e);
        return null;
    }
};



export const storerefreshToken = async (refresh) => {
    try {
        await AsyncStorage.setItem('refreshToken', refresh);
    } catch (e) {
        console.error(e);
    }
};

export const getrefreshToken = async () => {
    try {
        return await AsyncStorage.getItem('refreshToken');
    } catch (e) {
        console.error(e);
        return null;
    }
};
