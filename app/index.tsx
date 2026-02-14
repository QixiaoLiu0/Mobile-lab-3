import { View } from "react-native";
import ToDoList from "@/app/component/ToDoList";
import ToDoForm from "@/app/component/ToDoForm";

export default function Index() {
  return (
    <View>
      <ToDoList />
      <ToDoForm />
    </View>
  );
}
