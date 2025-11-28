import React from "react";
import MainPage from "./page/MainPage";
import TaskProvider from "./components/ContextAPI";

const App = () => {
  return (
    <TaskProvider>
      <MainPage />
    </TaskProvider>
  );
};

export default App;
