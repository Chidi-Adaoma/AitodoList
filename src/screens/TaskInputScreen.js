import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
// import api from "../utils/api";

export default function TaskInputScreen({ navigation }) {
  const [name, setName] = useState("");
  const [deadline, setDeadline] = useState("");
  const [importance, setImportance] = useState("");
  const [effort, setEffort] = useState("");

  const handleAddTask = async () => {
    try {
      const response = await api.post("/tasks/", {
        name,
        deadline,
        importance: parseInt(importance),
        effort: parseInt(effort),
      });
      if (response.status === 201) {
        navigation.navigate("TaskList");
      }
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Task Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Deadline (YYYY-MM-DD)"
        value={deadline}
        onChangeText={setDeadline}
        style={styles.input}
      />
      <TextInput
        placeholder="Importance (1-10)"
        value={importance}
        onChangeText={setImportance}
        style={styles.input}
      />
      <TextInput
        placeholder="Effort (1-10)"
        value={effort}
        onChangeText={setEffort}
        style={styles.input}
      />
      <Button title="Add Task" onPress={handleAddTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
