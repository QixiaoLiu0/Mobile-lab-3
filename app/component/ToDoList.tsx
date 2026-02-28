import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

interface ToDoListProp {
  tasks: String[];
}

const ToDoList = ({ tasks }: ToDoListProp) => {
  return (
    <ScrollView>
      {tasks.map((item, i) => (
        <Pressable key={i}>
          <View style={[styles.task, styles.incomplete]}>
            <Text style={styles.taskText}>{item}</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
};

export default ToDoList;

const styles = StyleSheet.create({
  task: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  completed: {
    backgroundColor: "#e0e0e0",
  },
  incomplete: {
    backgroundColor: "#fff",
  },
  taskText: {
    fontSize: 16,
  },
});
