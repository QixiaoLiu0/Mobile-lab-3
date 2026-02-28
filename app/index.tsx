import ToDoForm from "@/app/component/ToDoForm";
import ToDoList from "@/app/component/ToDoList";
import { View } from "react-native";

export default function Index() {
  const tasks = ["Do laundry", "Go to gym", "Walk dog"];
  return (
    <View>
      <ToDoList tasks={tasks} />
      <ToDoForm />
    </View>
  );
}
