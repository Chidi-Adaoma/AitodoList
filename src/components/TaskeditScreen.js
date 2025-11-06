import React, { useState, useEffect } from 'react';
import { View, Text, TextInput,StyleSheet,Alert,ActivityIndicator } from 'react-native';
import { editTask } from './api/api';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Button } from 'react-native-paper';

export default function TaskEditScreen({ navigation }) {
    const [task_name, setName] = useState('');
    const [deadline, setDeadline] = useState('');
    const [importance, setImportance] = useState('');
    const [effort, setEffort] = useState('');

    const route = useRoute();
    const { taskId } = route.params || {};
    const [loading, setLoading] = useState(false);
        
    
    
    useEffect(() => {
        if (!taskId) {
            console.error('Task ID not received in EditTask screen');
            Alert.alert('Error', 'No Task ID provided.');
            navigation.goBack();
        
        }
    }, []);

    const handleUpdate = async () => {
        const taskData = { task_name, deadline, importance, effort }
        setLoading(true)
        try {
            await editTask(taskId, taskData );
            setLoading(false)
            Alert.alert('Success', 'Task updated successfully!');
            navigation.navigate('TaskList');
        } catch (error) {
            setLoading(false)
            Alert.alert('Error', 'Failed to update task.');
        }
    };


    return (
        <View style={styles.container}>
            <Text style={styles.title}>Edit Task</Text>
            <TextInput
               style={[styles.input, styles.multiline]}
                placeholder="Task Name"
                value={task_name}
                onChangeText={setName}
            />
            <TextInput
                style={[styles.input, styles.multiline]}
                placeholder="Deadline Format(YYYY-MM-DDTHH:MM:SSZ)"
                value={deadline}
                onChangeText={setDeadline}
            />
            <TextInput
               style={[styles.input, styles.multiline]}
                placeholder="Importance (1-10)"
                value={importance}
                onChangeText={setImportance}
                 keyboardType="numeric"
            />
            <TextInput
               style={[styles.input, styles.multiline]}
                placeholder="Effort (1-10)"
                value={effort}
                onChangeText={setEffort}
                 keyboardType="numeric"
            />

        <Button mode="contained" onPress={handleUpdate} style={[styles.button]}> 
                
                {loading ? (
                    <View style={[styles.btnview]}>
                        
                        <Text> <ActivityIndicator size="large" color="#4CAF50" /> </Text>
                        <Text>DQN Re-training the model..... </Text>
                    </View>
                    
                ) : (
                    <Text> Update Task </Text>
                )}
                    
                    </Button>
        </View>
    );
}

const styles = StyleSheet.create({

    background: {
        flex: 1, 
        justifyContent: 'start', 
        alignItems: 'start',  
      },

      btnview:{
        width:'100%',flexDirection: "row",
        justifyContent: "start",
        alignItems: "center",
        borderRadius:10,
        gap:5
    },

      title:{
        fontSize:30,
        fontWeight:900,
        textTransform:'uppercase',
        textAlign:'center',
        color:'#eee',
        padding:10,
        backgroundColor:'#000'
    
      },
      
    container: {
        // flex: 1,
        padding: 20,
        backgroundColor: '#fff',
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
        backgroundColor: '#ccc',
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
        backgroundColor: '#fff',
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
        marginTop: 20,
        width: '100%',
        padding: 5,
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