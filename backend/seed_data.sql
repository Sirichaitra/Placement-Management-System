USE placement_db;

INSERT INTO students (name, email, password, branch, cgpa, skills, projects, resume)
VALUES
('Alice Johnson', 'alice@example.com', '$2b$12$KixP3u7q.eSgG8kKzhoapeH4Q5jfnGJvCvM3uHWDKJvLkYi1Y/6vO', 'CSE', 8.5, 'React,Python,SQL', 'Placement Portal', 'https://example.com/resume/alice'),
('Bob Patel', 'bob@example.com', '$2b$12$KixP3u7q.eSgG8kKzhoapeH4Q5jfnGJvCvM3uHWDKJvLkYi1Y/6vO', 'ECE', 7.8, 'Embedded Systems,Arduino', 'Smart Home System', 'https://example.com/resume/bob');

INSERT INTO recruiters (name, email, password, company, role)
VALUES
('Recruiter One', 'recruiter@example.com', '$2b$12$KixP3u7q.eSgG8kKzhoapeH4Q5jfnGJvCvM3uHWDKJvLkYi1Y/6vO', 'TechCorp', 'recruiter'),
('Officer User', 'officer@example.com', '$2b$12$KixP3u7q.eSgG8kKzhoapeH4Q5jfnGJvCvM3uHWDKJvLkYi1Y/6vO', 'College Placement', 'officer');

INSERT INTO jobs (company_name, role, package, eligibility_cgpa, description, recruiter_id)
VALUES
('TechCorp', 'Software Engineer', '12 LPA', 7.0, 'Build web applications using React and FastAPI.', 1),
('TechCorp', 'Data Analyst', '10 LPA', 7.5, 'Analyze datasets and support decision making.', 1);

INSERT INTO applications (student_id, job_id, status)
VALUES
(1, 1, 'Applied'),
(2, 2, 'Shortlisted');
