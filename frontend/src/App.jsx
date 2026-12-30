import { useState } from "react";
import "./App.css";

function App() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isLogin, setIsLogin] = useState(true);
    const [loggedIn, setLoggedIn] = useState(false);

    // Dashboard States
    const [language, setLanguage] = useState("Java");
    const [title, setTitle] = useState("");
    const [code, setCode] = useState("");
    const [output, setOutput] = useState("");

    // Programs
    const [programs, setPrograms] = useState([]);

    // Edit States
    const [editingId, setEditingId] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    // Login
    const login = async () => {

        const response = await fetch("http://localhost:8080/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const result = await response.text();

        if (result === "Login Successful!") {
            setLoggedIn(true);
        } else {
            alert(result);
        }
    };

    // Register
    const register = async () => {

        const response = await fetch("http://localhost:8080/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const result = await response.text();

        alert(result);

        if (result === "User registered successfully!") {
            setIsLogin(true);
            setUsername("");
            setPassword("");
        }
    };

    // Save Program
    const saveProgram = async () => {

        const response = await fetch("http://localhost:8080/api/program/save", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                language,
                title,
                code
            })
        });

        const result = await response.text();

        alert(result);

        loadPrograms();

        setTitle("");
        setLanguage("Java");
        setCode("");
    };

    // Load Programs
    const loadPrograms = async () => {

        const response = await fetch(
            `http://localhost:8080/api/program/user/${username}`
        );

        const data = await response.json();

        setPrograms(data);
    };

    // Delete Program
    const deleteProgram = async (id) => {

        const response = await fetch(
            `http://localhost:8080/api/program/${id}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.text();

        alert(result);

        loadPrograms();
    };

    // Edit Program
    const editProgram = (program) => {

        setEditingId(program.id);

        setTitle(program.title);

        setLanguage(program.language);

        setCode(program.code);

        setIsEditing(true);
    };

    // Update Program
    const updateProgram = async () => {

        const response = await fetch(
            `http://localhost:8080/api/program/${editingId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title,
                    language,
                    code
                })
            }
        );

        const result = await response.text();

        alert(result);

        setEditingId(null);
        setIsEditing(false);

        setTitle("");
        setLanguage("Java");
        setCode("");

        loadPrograms();
    };
// Run Code
const runCode = async () => {

    const response = await fetch(
        "http://localhost:8080/api/run",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                language,
                code
            })
        }
    );

    const result = await response.text();

    setOutput(result);
};
    // Dashboard
    if (loggedIn) {

        return (

            <div className="container">

                <h1>Online Code Compiler</h1>

                <h2>Welcome, {username}!</h2>

                <input
                    type="text"
                    placeholder="Program Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <br /><br />

                <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                >
                    <option>Java</option>
                    <option>Python</option>
                    <option>C</option>
                    <option>C++</option>
                </select>

                <br /><br />

                <textarea
                    rows="15"
                    cols="70"
                    placeholder="Write your code here..."
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                />

                <br /><br />
                <button onClick={runCode}>
                    Run
                </button>



                <button
                    style={{ marginLeft: "10px" }}
                    onClick={isEditing ? updateProgram : saveProgram}
                >
                    {isEditing ? "Update" : "Save"}
                </button>

                <button
                    style={{ marginLeft: "10px" }}
                    onClick={loadPrograms}
                >
                    My Programs
                </button>

               <button
                   style={{ marginLeft: "10px" }}
                   onClick={() => {
                       setLoggedIn(false);
                       setPrograms([]);
                       setTitle("");
                       setCode("");
                       setLanguage("Java");
                       setIsEditing(false);
                       setEditingId(null);
                       setOutput("");
                   }}
               >
                   Logout
               </button>

               <hr />

               <h3>Output</h3>

               <pre
                   style={{
                       backgroundColor: "#f4f4f4",
                       padding: "10px",
                       minHeight: "100px",
                       textAlign: "left",
                       whiteSpace: "pre-wrap"
                   }}
               >
                   {output}
               </pre>

               <hr />

               <h3>My Programs</h3>
                {programs.length === 0 ? (

                    <p>No programs found.</p>

                ) : (

                    programs.map((program) => (

                        <div
                            key={program.id}
                            style={{
                                border: "1px solid gray",
                                padding: "10px",
                                marginTop: "10px",
                                textAlign: "left"
                            }}
                        >

                            <h4>{program.title}</h4>

                            <p>
                                <b>Language:</b> {program.language}
                            </p>

                            <pre>{program.code}</pre>

                            <button
                                onClick={() => editProgram(program)}
                            >
                                Edit
                            </button>

                            <button
                                style={{ marginLeft: "10px" }}
                                onClick={() => deleteProgram(program.id)}
                            >
                                Delete
                            </button>

                        </div>

                    ))

                )}

            </div>

        );
    }
    // Login / Register Page
    return (

        <div className="container">

            <h1>{isLogin ? "Login" : "Register"}</h1>

            <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={isLogin ? login : register}>
                {isLogin ? "Login" : "Register"}
            </button>

            <p
                style={{ cursor: "pointer", color: "blue" }}
                onClick={() => {
                    setIsLogin(!isLogin);
                    setUsername("");
                    setPassword("");
                }}
            >
                {isLogin
                    ? "Don't have an account? Register"
                    : "Already have an account? Login"}
            </p>

        </div>

    );
}

export default App;