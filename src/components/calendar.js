import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text } from "react-native";
import { Agenda } from "react-native-calendars";
import { getTasks } from "./api/api"; 

export default function CalendarScreen() {
    const [tasks, setTasks] = useState({});
    const [loading, setLoading] = useState(true); 

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await getTasks();
                console.log("API Response:", response.data); 

                if (response && response.data) {
                    const taskData = formatTasksToCalendar(response.data);
                    console.log("Formatted Tasks:", taskData); 
                    setTasks(taskData);
                }
            } catch (error) {
                console.error("Failed to fetch tasks:", error.message);
            } finally {
                setLoading(false); 
            }
        };

        fetchTasks();
    }, []);

    const formatTasksToCalendar = (data) => {
        const formattedTasks = {};

        Object.keys(data).forEach((priority) => {
            data[priority].forEach((task) => {
                const taskDate = task.deadline.split("T")[0]; // Extract 'YYYY-MM-DD'
                if (!formattedTasks[taskDate]) {
                    formattedTasks[taskDate] = [];
                }
                formattedTasks[taskDate].push({
                    name: task.task_name,
                    priority: task.priority_score,
                });
            });
        });

        return formattedTasks;
    };

 
    const renderItem = (item) => (
        <View style={styles.item}>
            <Text>{item.name}</Text>
            <Text>Priority: {item.priority}</Text>
        </View>
    );

  
    if (loading) {
        return (
            <View style={styles.loading}>
                <Text>Loading tasks...</Text>
            </View>
        );
    }

    return (
        <Agenda
            items={tasks}
            selected={new Date().toISOString().split("T")[0]} 
            renderItem={renderItem}
            renderEmptyDate={() => (
                <View style={styles.emptyDate}>
                    <Text>No tasks for today</Text>
                </View>
            )}
            rowHasChanged={(r1, r2) => r1.name !== r2.name}
        />
    );
}

const styles = StyleSheet.create({
    loading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    },
    item: {
        backgroundColor: "#4CAF50",
        padding: 10,
        borderRadius: 5,
        marginBottom: 10,
        color:'#f5f009'
    },
    emptyDate: {
        backgroundColor: "#f9f9f9",
        padding: 10,
        borderRadius: 5,
        marginBottom: 10,
        alignItems: "center",
        justifyContent: "center",
    },
});
