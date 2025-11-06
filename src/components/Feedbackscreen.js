import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
// import axios from 'axios';
import { useRoute, useNavigation } from '@react-navigation/native';
import { singleTaskPrev , CompletedTask} from "./api/api"; 
import { Button } from 'react-native-paper';

export default function TaskDetailsScreen({navigation }){
    const route = useRoute();

    const {taskId} = route.params || {};

    const [task, setTask] = useState({});
    const [feedback, setFeedback] = useState('');
    const [rating, setRating] = useState('');
    const [loading, setLoading] = useState(true); 


     useEffect(() => {
       
        
            if (!taskId) {
                console.error('Task ID not received in EditTask screen');
                Alert.alert('Error', 'No Task ID provided.');
                navigation.goBack();
            
            }else{
                
                fetchTasks(taskId); 

            }
        }, []);



    const fetchTasks = async (taskId) => {
                try {
                    const response = await singleTaskPrev(taskId);
                  
                        setTask(response.data);
                        setLoading(false); 
                     
                    
                } catch (error) {
                    console.error("Failed to fetch tasks:", error.message);
                } finally {
                    setLoading(false); 
                }
            };
    

    const completeTask = async() => {
        await CompletedTask(taskId,{
            feedback,
            rating,
        })
            .then(() => {
                Alert.alert('Success', 'Task marked as completed!');
                navigation.navigate('TaskList');
            })
            .catch(error => console.error(error));
    };



    if(loading == true){

    return(
         <View style={styles.loading}>
            <Text>Loading tasks...</Text>           
        </View>

    )
}else{
    return(
        <View style={styles.container}>
            <Text style={styles.title}>TASK : {task.task_name}</Text>
            <Text>Deadline: {task.deadline}</Text>
            <Text>Priority: {task.priority_score}</Text>

        <View style={styles.box}>
            <TextInput
                style={styles.input}
                placeholder="Feedback"
                value={feedback}
                onChangeText={setFeedback}
            />
            <TextInput
                style={styles.input}
                placeholder="Rating (1-5)"
                value={rating}
                keyboardType="numeric"
                onChangeText={setRating}
            />
            <Button mode="contained" onPress={completeTask}  style={styles.button}> Mark as Completed </Button>

            </View>


        </View>
    
    )


}

}




const styles = StyleSheet.create({
    container: { padding: 20 ,   backgroundColor: "transparent",},
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
    input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
    box:{ 
         padding: 0, marginBottom: 10, borderRadius: 5 , marginTop: 30
    },
    loading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    button: {
        marginTop: 20,
        width: '100%',
        padding: 0,
        backgroundColor:'#50c10b',
        color:'#fff'
      },
});


