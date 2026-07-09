import { useEffect, useState } from "react";
import api from "../services/api";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

function Dashboard() {

    const [summary, setSummary] = useState({
        total_students: 0,
        total_recruiters: 0,
        total_jobs: 0,
        total_applications: 0
    });

    const [packages, setPackages] = useState({
        highest_package: 0,
        lowest_package: 0,
        average_package: 0
    });

    const [companies, setCompanies] = useState([]);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            const summaryResponse =
                await api.get("/dashboard/summary");

            const packageResponse =
                await api.get("/dashboard/package-analysis");

            const companyResponse =
                await api.get("/dashboard/company-stats");

            setSummary(summaryResponse.data);
            setPackages(packageResponse.data);
            setCompanies(companyResponse.data);

        }

        catch (error) {

            console.log(error);

            alert("Unable to load Dashboard.");

        }

    };

    const barData = {

        labels: [

            "Students",
            "Recruiters",
            "Jobs",
            "Applications"

        ],

        datasets: [

            {

                label: "Placement Statistics",

                data: [

                    summary.total_students,
                    summary.total_recruiters,
                    summary.total_jobs,
                    summary.total_applications

                ],

                backgroundColor: [

                    "#2563eb",
                    "#16a34a",
                    "#ea580c",
                    "#9333ea"

                ]

            }

        ]

    };

    const pieData = {

        labels: companies.map(c => c.company),

        datasets: [

            {

                data: companies.map(c => c.jobs),

                backgroundColor: [

                    "#2563eb",
                    "#16a34a",
                    "#ea580c",
                    "#9333ea",
                    "#06b6d4",
                    "#f43f5e",
                    "#eab308"

                ]

            }

        ]

    };

    return (

        <div className="container mt-5">

            <h1
                className="text-center fw-bold mb-5"
            >
                📊 Placement Dashboard
            </h1>

            <div className="row">

                <div className="col-md-3 mb-4">

                    <div className="dashboard-card blue">

                        <h5>👨‍🎓 Students</h5>

                        <h1>

                            {summary.total_students}

                        </h1>

                    </div>

                </div>

                <div className="col-md-3 mb-4">

                    <div className="dashboard-card green">

                        <h5>🏢 Recruiters</h5>

                        <h1>

                            {summary.total_recruiters}

                        </h1>

                    </div>

                </div>

                <div className="col-md-3 mb-4">

                    <div className="dashboard-card orange">

                        <h5>💼 Jobs</h5>

                        <h1>

                            {summary.total_jobs}

                        </h1>

                    </div>

                </div>

                <div className="col-md-3 mb-4">

                    <div className="dashboard-card purple">

                        <h5>📄 Applications</h5>

                        <h1>

                            {summary.total_applications}

                        </h1>

                    </div>

                </div>

            </div>

            <div className="row mt-4">

                <div className="col-md-6 mb-4">

                    <div className="card shadow-lg p-4">

                        <h3 className="mb-4">

                            💰 Package Analysis

                        </h3>

                        <h5>

                            Highest Package :
                            <span className="text-success">

                                {" "}
                                {packages.highest_package} LPA

                            </span>

                        </h5>

                        <h5>

                            Lowest Package :
                            <span className="text-danger">

                                {" "}
                                {packages.lowest_package} LPA

                            </span>

                        </h5>

                        <h5>

                            Average Package :
                            <span className="text-primary">

                                {" "}
                                {packages.average_package} LPA

                            </span>

                        </h5>

                    </div>

                </div>

                <div className="col-md-6 mb-4">

                    <div className="card shadow-lg p-4">

                        <h3 className="text-center mb-3">

                            📈 Statistics

                        </h3>

                        <Bar data={barData} />

                    </div>

                </div>

            </div>

            <div className="row">

                <div className="col-md-6 mb-4">

                    <div className="card shadow-lg p-4">

                        <h3 className="mb-4">

                            🏢 Company Statistics

                        </h3>

                        <table className="table table-striped">

                            <thead>

                                <tr>

                                    <th>Company</th>

                                    <th>Total Jobs</th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    companies.map(company => (

                                        <tr
                                            key={company.company}
                                        >

                                            <td>

                                                {company.company}

                                            </td>

                                            <td>

                                                {company.jobs}

                                            </td>

                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                    </div>

                </div>

                <div className="col-md-6 mb-4">

                    <div className="card shadow-lg p-4">

                        <h3
                            className="text-center mb-3"
                        >

                            🥧 Company Distribution

                        </h3>

                        <Pie data={pieData} />

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;