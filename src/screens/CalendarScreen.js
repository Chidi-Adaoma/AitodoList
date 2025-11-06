import React, { useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import { Agenda } from "react-native-calendars";

export default function CalendarScreen() {
  const [tasks, setTasks] = useState({
    "2024-12-21": [{ name: "Task 1" }],
    "2024-12-22": [{ name: "Task 2" }],
  });

  const renderItem = (item) => {
    return (
      <View style={styles.item}>
        <Text>{item.name}</Text>
      </View>
    );
  };

  return (
    <Agenda
      items={tasks}
      selected={"2024-12-21"}
      renderItem={renderItem}
      renderEmptyDate={() => <View />}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
});
