import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

const AddTaskScreen = ({ navigation }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleAddTask = () => {
        // Handle task addition logic (API call or state update)
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Task Title"
                value={title}
                onChangeText={setTitle}
            />
            <TextInput
                style={[styles.input, styles.multiline]}
                placeholder="Task Description"
                value={description}
                onChangeText={setDescription}
                multiline
            />
            <Button title="Add Task" onPress={handleAddTask} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    input: {
        borderBottomWidth: 1,
        borderColor: '#ddd',
        marginBottom: 20,
        fontSize: 16,
        padding: 10,
    },
    multiline: {
        height: 80,
    },
});

export default AddTaskScreen;
