import React, { useState } from 'react';
import { MdDelete } from "react-icons/md";
import { FcEditImage } from "react-icons/fc";

function Home() {
    const [input, setInput] = useState('');
    const [data, setData] = useState([]);
    const [editId, setEditId] = useState(0);

    const addTodo = () => {
        if (input !== "") {
            if (editId) {
                const updatedData = data.map((ans) =>
                    ans.id === editId ? { ...ans, list: input } : ans
                );
                setData(updatedData);
                setEditId(0);
            } else {
                setData([...data, { list: input, id: Date.now() }]);
            }
            setInput("");
        }
    };


    const handleSubmit = (e) => {
        e.preventDefault();
    };

 
    const onDelete = (id) => {
        setData(data.filter((ans) => ans.id !== id));
    };

   
    const onEdit = (id) => {
        const editData = data.find((ans) => ans.id === id);
        setInput(editData.list);
        setEditId(editData.id);
    };

    return (
        <>
            <div
                className="min-h-screen flex items-center justify-center bg-cover bg-center"
                style={{ backgroundImage: "url('https://i.pinimg.com/736x/ac/54/a1/ac54a128942c750799c2c1fe144d2467.jpg')", }}>

                <div className="w-full max-w-md bg-white/70 text-gray-900 border border-gray-200 rounded-xl p-8 shadow-xl backdrop-blur-md">
                    <h2 className="text-2xl font-bold text-center mb-6">TODO APP</h2>

                    <form className="flex gap-3 mb-6" onSubmit={handleSubmit}>
                        <input
                            onChange={(e) => setInput(e.target.value)} type="text" value={input} placeholder="Enter your task" className="flex-1 p-2 rounded text-gray-900 bg-white/80 border border-gray-300 focus:outline-none" />
                        <button onClick={addTodo} type="submit"
                            className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500 transition">
                            {editId ? "Edit" : "ADD"}
                        </button>
                    </form>

                    <div>
                        <ul className="list-disc pl-6 space-y-2">
                            {data.map((ans) => (
                                <li key={ans.id} className="flex items-center justify-between">
                                    <span>{ans.list}</span>
                                    <span className="flex gap-4 text-xl">
                                        <MdDelete onClick={() => onDelete(ans.id)}
                                            className="text-red-500 hover:text-red-700 cursor-pointer transition" />
                                        <FcEditImage onClick={() => onEdit(ans.id)}
                                            className="hover:scale-110 cursor-pointer transition"
                                        />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Home;
