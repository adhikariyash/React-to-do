import { useEffect, useState } from "react";

const App = () => {
  const [todos, setTodo] = useState(() => {
    const stored = localStorage.getItem("storedTodo");
    return stored ? JSON.parse(stored) : [];
  });
  const [edittodo, setEditTodo] =useState([])

  useEffect(() => {
    localStorage.setItem("storedTodo", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = e.target.text.value.trim();

   if(formData.length !==0){
      setTodo((prevtodo) => [ {
      id: Date.now(),
      task: formData,
    }, ...prevtodo])
      e.target.text.value = ''
   }
  };
  const handleDelete = (id) => {
    const filterData = todos.filter(todo => todo.id !== id);
    console.log(filterData)
    setTodo(filterData);
  };
  

  return (
    <>
      <div>
        <div className="title p-0">
          <h2 className="font-bold text-center border-b-2 text-4xl rounded shadow-2xs hover:border-2 hover:border-blue-400  shadow-gray-500 ease-in p-3 xl:text-5xl">
            To-Do List
          </h2>
        </div>
        <div className="input">
          <form
            className="flex gap-2 justify-center mt-7"
            onSubmit={(e) => {
              handleSubmit(e);
            }}
          >
            <input
              name="text"
              className="  border-2 text-center rounded p-2 text-2xl max-w-4/5 2xl:w-[40vw] lg:w-[50vw] font-semibold"
              type="text"
            />
            <button
              type="submit"
              className="font-bold text-2xl hover:bg-white hover:text-black p-2 border-2 rounded "
            >
              add
            </button>
          </form>
        </div>
        <div className="mt-3 p-5 uppercase font-mono gap-4 text-center flex flex-col justify-center content-center ">
          <h2 className="font-semibold text-3xl mb-3">Your pending Tasks</h2>
          <div>
            {todos.map((todo) => (
              <div className=" lg:flex lg:justify-center" key={todo.id}>
                <div
                  className=" flex justify-between p-3 border bg-green-700 rounded mb-2 font-semibold xl:w-[50vw] lg:w-[50vw]"
                 
                >
                  <p className="text-3xl"  >{todo.task}</p>
                  <button
                    className="delete text-2xl hover:bg-black hover:border-3 rounded-full px-2 py-0 "
                    onClick={() => {
                      handleDelete(todo.id);
                    }}
                  >
                    🗑
                  </button>
                 
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
export default App;
