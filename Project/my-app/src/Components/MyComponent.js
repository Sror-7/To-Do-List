import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import { deleteTodo, updateTodo } from "../features/todos/todosSlice";
import { useDispatch } from "react-redux";

export default function TaskList({ todo }) {
  const [showEditBox, setShowEditBox] = useState(false);
  const [editedTitle, setEditedTitle] = useState(todo.title);
  const [editedInfo, setEditedInfo] = useState(todo.info);

  const dispatch = useDispatch();

  function handleEditClick() {
    setShowEditBox(true);
  }
  function handleCloseEditBox() {
    setShowEditBox(false);
  }
  function DeleteTodo() {
    dispatch(deleteTodo({ id: todo.id }));
  }
  function UpdateTodo() {
    dispatch(
      updateTodo({
        updatedData: {
          id: todo.id,
          title: editedTitle,
          info: editedInfo,
          isCompleted: todo.isCompleted,
        },
      })
    );

    handleCloseEditBox();
  }
  function CompleteTask() {
    dispatch(
      updateTodo({
        updatedData: {
          id: todo.id,
          title: todo.title,
          info: todo.info,
          isCompleted: !todo.isCompleted,
        },
      })
    );
  }
  return (
    <>
      {showEditBox && (
        <div
          style={{
            position: "fixed",
            background: "rgb(0 0 0 / 50%)",
            color: "white",
            zIndex: 100,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            height: "100%",
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "22px",
              paddingTop: "30px",
              borderRadius: "5px",
            }}
          >
            <TextField
              label="عنوان المهمة"
              variant="outlined"
              fullWidth
              style={{ marginBottom: "10px", background: "white" }}
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
            />
            <TextField
              label="معلومات المهمة"
              variant="outlined"
              fullWidth
              style={{ marginBottom: "10px", background: "white" }}
              value={editedInfo}
              onChange={(e) => setEditedInfo(e.target.value)}
            />
            <Button
              variant="contained"
              style={{ marginRight: "10px", backgroundColor: "#76222f" }}
              onClick={() => {
                UpdateTodo();
              }}
            >
              تحديث
            </Button>
            <Button variant="outlined" onClick={handleCloseEditBox}>
              إلغاء
            </Button>
          </div>
        </div>
      )}

      <div
        className="task"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#28288b",
          padding: "3px 9px",
          color: "white",
        }}
      >
        <div className="left">
          <IconButton
            aria-label="delete"
            size="large"
            style={{
              color: "#a43838",
              padding: "5px",
              border: "3px solid",
              background: "white",
              fontSize: "22px",
              marginRight: "5px",
            }}
            onClick={DeleteTodo}
          >
            <DeleteIcon fontSize="inherit" />
          </IconButton>
          <IconButton
            onClick={handleEditClick}
            aria-label="edit"
            size="large"
            style={{
              color: "rgb(56 72 164)",
              padding: "5px",
              border: "3px solid",
              background: "white",
              fontSize: "22px",
              marginRight: "5px",
            }}
          >
            <EditIcon fontSize="inherit" />
          </IconButton>
          <IconButton
            aria-label="add"
            size="large"
            style={{
              color: todo.isCompleted ? "white" : "rgb(62 153 51)",
              padding: "5px",
              border: "3px solid rgb(62 153 51)",
              background: !todo.isCompleted ? "white" : "rgb(62 153 51)",
              fontSize: "22px",
              marginRight: "5px",
            }}
            onClick={CompleteTask}
          >
            <AddIcon fontSize="inherit" />
          </IconButton>
        </div>
        <div className="right">
          <h3 style={{ marginBottom: "4px", textAlign: "right" }}>
            {todo.title}
          </h3>
          <p
            style={{
              marginTop: "0",
              fontSize: "12px",
              textAlign: "right",
              color: "#ffffffeb",
            }}
          >
            {todo.info}
          </p>
        </div>
      </div>
    </>
  );
}
