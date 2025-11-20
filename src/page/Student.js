import { Routes, Route } from "react-router-dom";

function Student() {
  return (
    <main class="container">
      <header class="header">
        <div class="profile">
          <img
            src="https://via.placeholder.com/48"
            alt="Student"
            class="avatar"
          />
          <div>
            <div class="name">Student Name</div>
            <div class="role">Student</div>
          </div>
        </div>
        <h1 class="title">Student Dashboard</h1>
      </header>

      <section class="card">
        <h2 class="card-title">Assignments</h2>
        <div class="assignments">
          <article class="assignment">
            <div class="assign-head">
              <div class="assign-title">Quiz 1: Intro Concepts</div>
              <div class="assign-meta">
                Due: <strong>2025-12-01</strong>
              </div>
            </div>
            <p class="assign-desc">
              Short instructions: answer the 5 MCQs and one short answer.
            </p>
            <div class="assign-actions">
              <a href="#" class="btn small">
                View Details
              </a>
              <a href="#submit" class="btn small outline">
                Submit
              </a>
            </div>
          </article>

          <article class="assignment">
            <div class="assign-head">
              <div class="assign-title">Homework 1: Reading</div>
              <div class="assign-meta">
                Due: <strong>2025-12-05</strong>
              </div>
            </div>
            <p class="assign-desc">
              Read chapter 2 and answer short questions.
            </p>
            <div class="assign-actions">
              <a href="#" class="btn small">
                View Details
              </a>
              <a href="#submit" class="btn small outline">
                Submit
              </a>
            </div>
          </article>
        </div>
      </section>

      <section class="card" id="submit">
        <h2 class="card-title">Submit Answer / Upload</h2>
        <form
          class="submit-form"
          action="#"
          method="post"
          enctype="multipart/form-data"
          novalidate
        >
          <label>
            Select Assignment
            <select name="assignment" required>
              <option value="">-- choose assignment --</option>
              <option value="quiz1">Quiz 1: Intro Concepts</option>
              <option value="hw1">Homework 1: Reading</option>
            </select>
          </label>

          <label>
            Your Answer (text)
            <textarea
              name="answerText"
              rows="6"
              placeholder="Type your answer here..."
            ></textarea>
          </label>

          <label>
            Upload File (optional)
            <input
              type="file"
              name="answerFile"
              accept=".pdf,.doc,.docx,.txt,.zip"
            />
            <small class="note">
              Allowed: pdf, doc, txt, zip. Max size depends on server.
            </small>
          </label>

          <label class="inline">
            <input type="checkbox" name="honor" required />
            <span>I confirm this submission is my own work.</span>
          </label>

          <div class="actions">
            <button type="submit" class="btn primary">
              Submit
            </button>
            <button type="reset" class="btn">
              Reset
            </button>
          </div>
        </form>
      </section>

      <section class="card">
        <h2 class="card-title">Scores & Feedback</h2>
        <div class="scores">
          <table class="score-table">
            <thead>
              <tr>
                <th>Assignment</th>
                <th>Date</th>
                <th>Score</th>
                <th>Feedback</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Quiz 1: Intro Concepts</td>
                <td>2025-12-02</td>
                <td>85 / 100</td>
                <td>Good work — review question 3.</td>
              </tr>
              <tr>
                <td>Homework 1: Reading</td>
                <td>2025-12-06</td>
                <td>92 / 100</td>
                <td>Excellent explanations.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <footer class="footer">Made for students — modify as needed.</footer>
    </main>
  );
}

export default Student;
