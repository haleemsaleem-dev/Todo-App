import React, { useContext } from "react";
import { TaskContext } from "../components/ContextAPI";

const MainPage = () => {
  const {
    input,
    inputHandle,
    addList,
    list,
    dellItem,
    editBtn,
    updateItem,
    editId,
    cancelEdit,
  } = useContext(TaskContext);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-200 to-gray-400 p-6">
      <div className="w-[400px] bg-white shadow-2xl rounded-3xl p-6 border border-gray-300">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-gray-800 tracking-wider drop-shadow-lg">
          Todo App
        </h1>

        <div className="flex gap-3 mb-5">
          <input
            type="text"
            value={input}
            onChange={inputHandle}
            placeholder="Enter your task..."
            className="border border-gray-300 p-3 flex-1 rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all"
          />

          {editId === null ? (
            <button
              onClick={addList}
              className="bg-blue-900 hover:bg-blue-600 text-white px-5 py-2 rounded-xl shadow-lg transition-transform transform hover:scale-105"
            >
              Add
            </button>
          ) : (
            <>
              <button
                onClick={updateItem}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-xl shadow-lg transition-transform transform hover:scale-105"
              >
                Update
              </button>
              <button
                onClick={cancelEdit}
                className="bg-gray-400 hover:bg-gray-500 text-white px-5 py-2 rounded-xl shadow-lg transition-transform transform hover:scale-105"
              >
                Cancel
              </button>
            </>
          )}
        </div>

        <ul className="list-none pl-0 space-y-3 mt-4 max-h-[350px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200">
          {list.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center bg-gray-50 p-3 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-200"
            >
              <span className="text-gray-800 font-medium">{item.text}</span>
              <div className="space-x-2">
                <button
                  onClick={() => dellItem(item.id)}
                  className="px-4 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition shadow-md"
                >
                  Delete
                </button>
                <button
                  onClick={() => editBtn(item.id)}
                  className="px-4 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition shadow-md"
                >
                  Edit
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MainPage;
