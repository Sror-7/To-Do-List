import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import TaskList from "./MyComponent";
import { useState } from "react";
import { v4 as uuid } from "uuid";
import { useSelector, useDispatch } from "react-redux";
import { addTodo } from "../features/todos/todosSlice";
export default function ToDoList() {
  const [textFieldValue, setTextFieldValue] = useState("");
  const [displayedTodosTypes, setDisplayedTodosTypes] = useState("all");
  const dispatch = useDispatch();
  const todos = useSelector((state) => {
    return state.todos.value;
  });
  let filteredTodos = todos;

  if (displayedTodosTypes === "completed") {
    filteredTodos = filteredTodos.filter((t) => t.isCompleted);
  } else if (displayedTodosTypes === "non-completed") {
    filteredTodos = filteredTodos.filter((t) => !t.isCompleted);
  }

  function handleChange(event) {
    setDisplayedTodosTypes(event.target.value);
  }

  function LoadTaskList() {
    return (
      <>
        {filteredTodos.map((task, index) => (
          <Grid key={index} size={12}>
            <TaskList id={task.id} todo={task} />
          </Grid>
        ))}
      </>
    );
  }
  function AddNewTask() {
    if (textFieldValue === "") return;
    dispatch(
      addTodo({
        newTodo: {
          id: uuid(),
          title: textFieldValue,
          info: "",
          isCompleted: false,
        },
      })
    );
    setTextFieldValue("");
  }

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Container maxWidth="xs">
        <Box
          sx={{ bgcolor: "#e7e7e76e", maxHeight: "80vh" }}
          style={{
            padding: "10px 10px",
            border: "1px solid #24427c",
          }}
        >
          <h1
            style={{
              fontSize: "40px",
              marginTop: "5px",
              marginBottom: "20px",
            }}
          >
            مهامي
          </h1>
          <ToggleButtonGroup
            color="primary"
            value={displayedTodosTypes}
            exclusive
            onChange={handleChange}
            aria-label="Platform"
            style={{ justifyContent: "center", marginBottom: "35px" }}
          >
            <ToggleButton value="non-completed">غير منجز</ToggleButton>
            <ToggleButton value="completed">منجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>
          <Grid
            container
            spacing={1}
            style={{ maxHeight: "30vh", overflowY: "scroll" }}
          >
            <LoadTaskList />
          </Grid>
          <div
            style={{
              marginTop: "25px",
              display: "grid",
              gridTemplateColumns: "30% 1fr",
              columnGap: "10px",
            }}
          >
            <Button
              variant="contained"
              style={{
                fontSize: "15px",
                fontWeight: "bold",
                backgroundColor: "#76222f",
              }}
              onClick={AddNewTask}
            >
              أضافة
            </Button>
            <TextField
              id="outlined-basic"
              label="عنوان المهمة"
              variant="outlined"
              value={textFieldValue}
              onChange={(e) => {
                setTextFieldValue(e.target.value);
              }}
            />
          </div>
        </Box>
      </Container>
    </Box>
  );
}
