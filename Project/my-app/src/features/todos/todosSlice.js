import { createSlice } from "@reduxjs/toolkit";
function getDataFromLocalStorage() {
  const storedUserData = localStorage.getItem("MyTodoAppData");
  const initialValue = storedUserData ? JSON.parse(storedUserData) : [];
  return initialValue;
}

export const todosSlice = createSlice({
  name: "todos",
  initialState: {
    value: getDataFromLocalStorage(),
  },
  reducers: {
    addTodo: (state, action) => {
      const storedTodos = getDataFromLocalStorage();
      const updated = [...storedTodos, action.payload.newTodo];
      state.value = updated;

      localStorage.setItem("MyTodoAppData", JSON.stringify(updated));
    },
    updateTodo: (state, action) => {
      let storedTodos = getDataFromLocalStorage();

      storedTodos = storedTodos.map((task) =>
        task.id === action.payload.updatedData.id
          ? { ...task, ...action.payload.updatedData }
          : task
      );
      state.value = storedTodos;

      localStorage.setItem("MyTodoAppData", JSON.stringify(storedTodos));
    },
    deleteTodo: (state, action) => {
      let storedTodos = getDataFromLocalStorage();

      storedTodos = storedTodos.filter((task) => task.id !== action.payload.id);
      state.value = storedTodos;

      localStorage.setItem("MyTodoAppData", JSON.stringify(storedTodos));
    },
  },
});
export const { addTodo, deleteTodo, updateTodo } = todosSlice.actions;

export default todosSlice.reducer;
