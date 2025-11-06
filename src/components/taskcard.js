import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { Layout, FadeIn, FadeOut } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialIcons';

const TaskCard = ({ task, onComplete, onDelete }) => {
    return (
        <Animated.View
            style={[styles.card, task.isCompleted && styles.completedCard]}
            entering={FadeIn}
            exiting={FadeOut}
            layout={Layout.springify()}
        >
            <Text style={styles.title}>{task.title}</Text>
            <Text style={styles.description}>{task.description}</Text>
            <View style={styles.actions}>
                <TouchableOpacity onPress={onComplete}>
                    <Icon name="check-circle" size={24} color="green" />
                </TouchableOpacity>
                <TouchableOpacity onPress={onDelete}>
                    <Icon name="delete" size={24} color="red" />
                </TouchableOpacity>
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        margin: 10,
        padding: 15,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        flexDirection: 'column',
    },
    completedCard: {
        opacity: 0.6,
        backgroundColor: '#d3ffd3',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    description: {
        fontSize: 14,
        color: '#555',
        marginBottom: 10,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
});

export default TaskCard;
