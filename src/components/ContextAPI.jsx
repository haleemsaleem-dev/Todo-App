import React, { createContext, useState } from "react";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);
  const [editId, setEditId] = useState(null);

  const inputHandle = (e) => {
    setInput(e.target.value);
  };

  const addList = () => {
    if (!input.trim()) return;
    const unique = { id: Date.now(), text: input };
    setList([...list, unique]);
    setInput("");
  };

  const dellItem = (id) => {
    const check = list.filter((item) => item.id !== id);
    setList(check);
  };

  const editBtn = (id) => {
    const itemToEdit = list.find((item) => item.id === id);
    setEditId(id);
    setInput(itemToEdit.text);
  };

  const updateItem = () => {
    if (!input.trim()) return;

    const updatedList = list.map((item) => {
      if (item.id === editId) {
        return { ...item, text: input };
      } else {
        return item;
      }
    });

    setList(updatedList);
    setInput("");
    setEditId(null);
  };

  const cancelEdit = () => {
    setInput("");
    setEditId(null);
  };

  return (
    <TaskContext.Provider
      value={{
        inputHandle,
        input,
        addList,
        list,
        dellItem,
        editBtn,
        updateItem,
        editId,
        cancelEdit,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export default TaskProvider;
