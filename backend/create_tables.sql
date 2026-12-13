CREATE DATABASE IF NOT EXISTS placement_db;
USE placement_db;

CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    branch VARCHAR(80),
    cgpa FLOAT,
    skills TEXT,
    projects TEXT,
    resume TEXT
);

CREATE TABLE IF NOT EXISTS recruiters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    company VARCHAR(140),
    role VARCHAR(60) NOT NULL DEFAULT 'recruiter'
);

CREATE TABLE IF NOT EXISTS jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(140) NOT NULL,
    role VARCHAR(140) NOT NULL,
    package VARCHAR(80) NOT NULL,
    eligibility_cgpa FLOAT NOT NULL,
    description TEXT,
    recruiter_id INT,
    FOREIGN KEY (recruiter_id) REFERENCES recruiters(id)
);

CREATE TABLE IF NOT EXISTS applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    job_id INT NOT NULL,
    status VARCHAR(60) NOT NULL DEFAULT 'Applied',
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (job_id) REFERENCES jobs(id)
);
