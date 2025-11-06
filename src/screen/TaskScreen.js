import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Text, FlatList } from 'react-native';

export default function TaskScreen() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState('');
  const [deadline, setDeadline] = useState('');
  const [importance, setImportance] = useState('');
  const [effort, setEffort] = useState('');

  const fetchTasks = () => {
    fetch('http://127.0.0.1:8000/tasks/', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
      .then((res) => res.json())
      .then((data) => setTasks(data));
  };

  const addTask = () => {
    const newTask = { name: taskName, deadline, importance, effort };
    fetch('http://127.0.0.1:8000/tasks/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTask),
    })
      .then((res) => res.json())
      .then(() => {
        fetchTasks();
        setTaskName('');
        setDeadline('');
        setImportance('');
        setEffort('');
      });
  };

  const prioritizeTasks = () => {
    fetch('http://127.0.0.1:8000/tasks/prioritize/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })
      .then(() => fetchTasks());
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <View>
      <Text>Tasks</Text>
      <TextInput placeholder="Task Name" onChangeText={setTaskName} value={taskName} />
      <TextInput placeholder="Deadline" onChangeText={setDeadline} value={deadline} />
      <TextInput placeholder="Importance" onChangeText={setImportance} value={importance} />
      <TextInput placeholder="Effort" onChangeText={setEffort} value={effort} />
      <Button title="Add Task" onPress={addTask} />
      <Button title="Prioritize Tasks" onPress={prioritizeTasks} />
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Text>{item.name}</Text>
            <Text>Deadline: {item.deadline}</Text>
            <Text>Priority: {item.priority_score || 'Not prioritized'}</Text>
          </View>
        )}
      />
    </View>
  );
}
