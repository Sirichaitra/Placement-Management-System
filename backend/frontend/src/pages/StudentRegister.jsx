import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function StudentRegister() {

    const navigate = useNavigate();

    const [student, setStudent] = useState({
        name: "",
        roll_no: "",
        email: "",
        password: "",
        branch: "",
        cgpa: "",
        skills: "",
        resume: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");

        if (
            !student.name ||
            !student.roll_no ||
            !student.email ||
            !student.password
        ) {
            setError("Please fill all required fields.");
            return;
        }

        try {

            const response = await api.post(
                "/students/register",
                student
            );

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/student/login");
            }, 2000);

        } catch (err) {

            if (err.response) {

                if (err.response.data.error) {
                    setError(err.response.data.error);
                } else {
                    setError("Registration Failed");
                }

            } else {
                setError("Server not responding.");
            }
        }
    };

    return (

        <div
            className="container d-flex justify-content-center align-items-center"
            style={{ minHeight: "90vh" }}
        >

            <div
                className="card shadow-lg p-4"
                style={{ width: "600px" }}
            >

                <h2
                    className="text-center text-primary mb-4"
                >
                    Student Registration
                </h2>

                {message &&
                    <div className="alert alert-success">
                        {message}
                    </div>
                }

                {error &&
                    <div className="alert alert-danger">
                        {error}
                    </div>
                }

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label>Name</label>
                        <input
                            type="text"
                            className="form-control"
                            name="name"
                            value={student.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Roll Number</label>
                        <input
                            type="text"
                            className="form-control"
                            name="roll_no"
                            value={student.roll_no}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Email</label>
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={student.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Password</label>
                        <input
                            type="password"
                            className="form-control"
                            name="password"
                            value={student.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Branch</label>
                        <input
                            type="text"
                            className="form-control"
                            name="branch"
                            value={student.branch}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>CGPA</label>
                        <input
                            type="number"
                            step="0.01"
                            className="form-control"
                            name="cgpa"
                            value={student.cgpa}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Skills</label>
                        <input
                            type="text"
                            className="form-control"
                            name="skills"
                            value={student.skills}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Resume URL</label>
                        <input
                            type="text"
                            className="form-control"
                            name="resume"
                            value={student.resume}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                    >
                        Register
                    </button>

                </form>

                <div className="text-center mt-3">

                    Already have an account?

                    <br />

                    <Link to="/student/login">
                        Login Here
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default StudentRegister;