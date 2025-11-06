

import React, { useState, useEffect,useCallback  } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, Text, FlatList, Alert, TouchableOpacity, StyleSheet,Button } from 'react-native';
import * as Notifications from 'expo-notifications';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { getTasks,deleteTask,logoutUser } from './api/api';
import { Platform } from 'react-native';
import { getrefreshToken } from './utils/storage';


export default function TaskListScreen({ navigation }) {
    const [tasks, setTasks] = useState({ high_priority: [], medium_priority: [], low_priority: [] });
    const [loading, setLoading] = useState(false);
     
    useEffect(() => {

        fetchTasks();
    }, []);



    // useFocusEffect(
    //     useCallback(() => {
         
    //             fetchTasks();
            
    //     }, [])
    // );


    const handleDeleteTask = async (taskId) => {
        Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                onPress: async () => {
                    setLoading(true);
                    try {
                        await deleteTask(taskId);
                        Alert.alert('Deleted', `Task with ID ${taskId} has been deleted.`);
                        fetchTasks(); // Refresh tasks after deletion
                    } catch (error) {
                        Alert.alert('Error', `Failed to delete task: ${error.message}`);
                    } finally {
                        setLoading(false);
                    }
                },
                style: 'destructive',
            },
        ]);
    };


    
    const handleLogout = async () => {
        Alert.alert('Logging Out', 'Are you sure you want to sign out?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Logout',
                onPress: async () => {
                    const refresh = await getrefreshToken()
                    try {
                        await logoutUser({refresh});
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Login' }],
                        });
                    } catch (error) {
                        Alert.alert('Error', `Failed to log out: ${error.message}`);
                    }
                },
                style: 'destructive',
            },
        ]);
    };



    const fetchTasks = async () => {
        try {
            const response = await getTasks();
            setTasks(response.data);
            scheduleNotifications(response.data.high_priority);
        } catch (error) {
            Alert.alert('Error', `Failed to fetch tasks: ${error}`);
        }
    };

    const scheduleNotifications = async (highPriorityTasks) => {
        const { status } = await Notifications.getPermissionsAsync();
        if (status !== 'granted') {
            const { status: newStatus } = await Notifications.requestPermissionsAsync();
            if (newStatus !== 'granted') {
                Alert.alert('Notification Error', 'Notification permissions not granted.');
                return;
            }
        }


        highPriorityTasks.forEach(async (task) => {
            try {
                await Notifications.scheduleNotificationAsync({
                    content: {
                        title: 'High Priority Task',
                        body: `Task "${task.task_name}" requires your attention.`,
                        sound: Platform.OS === 'android' ? 'ringtone' : '../../assets/ringtone.mp3',
                    },
                    //trigger: null, // Immediate notification
                    trigger: { seconds: 10 },
                });

                // Notification for tasks with deadlines within 5 minutes
                const deadline = new Date(task.deadline);
                const now = new Date();
                const timeDifference = deadline.getTime() - now.getTime();

                if (timeDifference > 0 && timeDifference <=  60 * 60 * 1000) {
                    await Notifications.scheduleNotificationAsync({
                        content: {
                            title: 'Upcoming Task Deadline',
                            body: `Task "${task.task_name}" is due in 5 minutes.`,
                            // sound: true,
                            sound:  Platform.OS === 'android' ? 'ringtone' : '../../assets/ringtone.mp3',
                        },
                        trigger: { seconds: Math.ceil(timeDifference / 1000) },
                    });
                }
            } catch (error) {
                console.error('Error scheduling notification:', error);
            }
        });
    };




        
            const editTask_fun = (taskId) => {
                if(taskId){
                navigation.navigate('EditTask',{taskId});
                }else{
                    Alert.alert('Error Fetching Task ID');
                }
            };

            const handleTaskClick = (task, isPastDeadline) => {
                const taskId = task.id 
                if (task.is_completed || isPastDeadline) {
                    Alert.alert('Task Completed', 'This task has already been completed. or passed deadline');
                } else {
                    navigation.navigate('feedback', {taskId});
                }
            };

    const renderTask = ({item, priorityType }) => {
    
    const deadline = new Date(item.deadline);
    const now = new Date();
    const isPastDeadline = deadline.getTime() < now.getTime();

        return(
        <TouchableOpacity 

        style={
            isPastDeadline || item.is_completed ? styles.faint :  styles.task 
           
        }
        
        onPress={() => handleTaskClick(item,isPastDeadline)}>
            <View>
                <Text style={styles.taskName}>{item.task_name}</Text>
                <Text>Priority Score: {item.priority_score}</Text>
                <Text>Deadline: {new Date(item.deadline).toLocaleString()}</Text>

                <View style={styles.rating_wrap}>
                
                  

                <View style={styles.rating}>
                    <Icon name="face" size={20} color="green" />
                    <Text>:: {item.feedback}</Text>
                </View>
                   

                </View>
                <View>

               
                </View>

                {isPastDeadline || item.is_completed == true ?(
                    <Icon name="check-circle" size={24} color="green" style={styles.check_icon} />
                ):('')}
            </View>

            <View style={styles.actions_wrap}>
            <View style={styles.actions}>

            {!isPastDeadline && item.is_completed == false  && (
                    <TouchableOpacity onPress={() => editTask_fun(item.id)} style={styles.editButton}>
                        <Icon name="edit" size={15} color="#fff" />
                    </TouchableOpacity>
                )}

                <TouchableOpacity onPress={() => handleDeleteTask(item.id)} style={styles.deleteButton}>
                    <Icon name="delete" size={15} color="#fff" />
                </TouchableOpacity>

                
            </View>


            <View style={styles.rating}> 
            <Text> {item.rating} </Text> 
            <Icon name="star" size={18} color="green"  /> 
            </View>

            </View>

        </TouchableOpacity>
    )
};

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                
                <Text> Task List </Text>
         
            </Text>
        
            <FlatList
                data={[
                    ...tasks.high_priority.map((task) => ({ ...task, priorityType: 'High' })),
                    ...tasks.medium_priority.map((task) => ({ ...task, priorityType: 'Medium' })),
                    ...tasks.low_priority.map((task) => ({ ...task, priorityType: 'Low' })),
                ]}
                keyExtractor={(item) => `${item.id}-${item.priorityType}`}
                renderItem={({ item }) => renderTask({ item, priorityType: item.priorityType })}
            />

             <View style={styles.footer}>
                <TouchableOpacity onPress={() => navigation.navigate('calender')} style={styles.calender} >
                <Icon name="event" size={30} color="#fff" />
               </TouchableOpacity>

               <TouchableOpacity onPress={() => Alert.alert('Yello !, please click on the the task boxes to submit a feedbak')} style={styles.feedback} >
                <Icon name="feedback" size={30} color="#fff" />
               </TouchableOpacity>

            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('TaskInput')}
            >
                <Icon name="add" size={30} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.fab}
                onPress={() => {handleLogout()}}
            >
                <Icon name="logout" size={30} color="#fff" />
            </TouchableOpacity>
            </View>

            {/* <Button mode="contained"   onPress={() => navigation.navigate('calendar')} title='Calender' />  */}
                 
        </View>
    );
}


const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9',marginTop: 60, },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', display:'flex', alignItems:'stretch', justifyContent:'space-between' },
    task: { padding: 15, borderWidth: 1, borderRadius: 10, borderColor: '#ddd', marginBottom: 10, backgroundColor: '#fff' },
    faint: { padding: 15, borderWidth: 1, borderRadius: 10, borderColor: '#ddd', marginBottom: 10, backgroundColor: '#eee' },
    taskName: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
    actions: { flexDirection: 'row', marginTop: 10 ,},
    editButton: { backgroundColor: '#4CAF50', padding: 5, marginRight: 10, borderRadius: 5 },
    deleteButton: { backgroundColor: '#f44336', padding: 5, borderRadius: 5 },
    check_icon: {position:'absolute', top:10, right:-250, width:'100%'},
    footer:{
        width:'100%',position:'fixed', bottom:0,backgroundColor:'transparent',padding:10,  flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius:10
    },

    actions_wrap:{
        width:'100%',
        backgroundColor:'transparent',  flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    rating_wrap:{
        paddingTop:5, 
        marginBottom:5,
    },
    rating:{
        paddingTop:0,  flexDirection: "row",
        justifyContent: "start",
        alignItems: "center",
        gap:0
    },

    
    fab: {
        // position: 'absolute',
        // right: 20,
        // bottom: 20,
        backgroundColor: '#4CAF50',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 5,
        boxShadow:'0 4px 8px #000'

    },
    calender:{
        // position:'absolute',
        // position: 'absolute',
        // left: 10,
        // bottom: 20,
        backgroundColor: '#4CAF50',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 5,
        boxShadow:'0 4px 8px #000'

    },

    feedback:{
        backgroundColor: '#4CAF50',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 5,
        boxShadow:'0 4px 8px #000'

    }
});
