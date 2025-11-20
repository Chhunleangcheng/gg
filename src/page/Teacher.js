import { Routes, Route } from "react-router-dom";
import Header from "../Header";

function Teacher() {
  return (  
    
    <main class="container">
    <header class="header">
      <div class="profile">
        <img src="https://via.placeholder.com/48" alt="Profile" class="avatar" />
        <div>
          <div class="name">Teacher Name</div>
          <div class="role">Instructor</div>
        </div>
      </div>
      <h1 class="title">Teacher Dashboard — Create & Manage</h1>
    </header>

    <form class="teacher-form" action="#" method="post" novalidate>
      <details open>
        <summary class="section-title">Create Class</summary>
        <div class="section">
          <label>
            Class Name
            <input type="text" name="className" placeholder="e.g. Biology 101" required />
          </label>

          <label>
            Class Code (optional)
            <input type="text" name="classCode" placeholder="e.g. BIO101-JAN" />
          </label>

          <label>
            Description
            <textarea name="classDesc" rows="3" placeholder="Short description"></textarea>
          </label>

          <label class="inline">
            <span>Visibility</span>
            <select name="visibility">
              <option value="private">Private</option>
              <option value="public">Public</option>
            </select>
          </label>
        </div>
      </details>

      <details>
        <summary class="section-title">Add Students</summary>
        <div class="section">
          <label>
            Add by email (one per line)
            <textarea name="studentEmails" rows="5" placeholder="student1@example.com&#10;student2@example.com"></textarea>
          </label>

          <label>
            Or upload CSV (email,name)
            <input type="file" name="studentsCsv" accept=".csv,text/csv" />
          </label>

          <div class="note">Tip: use comma or newline separated emails. CSV will be parsed on server-side.</div>
        </div>
      </details>

      <details>
        <summary class="section-title">Create Quiz / Homework</summary>
        <div class="section">
          <label>
            Title
            <input type="text" name="assignmentTitle" placeholder="Quiz 1: Intro concepts" required />
          </label>

          <label>
            Type
            <select name="assignmentType">
              <option>Quiz</option>
              <option>Homework</option>
              <option>Assignment</option>
            </select>
          </label>

          <label>
            Instructions / Description
            <textarea name="assignmentDesc" rows="4" placeholder="Write instructions or description"></textarea>
          </label>

          <label>
            Due date
            <input type="date" name="dueDate" />
          </label>

          <fieldset class="questions">
            <legend>Questions (simple static template)</legend>

            <label>
              Question 1
              <input type="text" name="q1" placeholder="What is ... ?" />
            </label>

            <label>
              Question 2
              <input type="text" name="q2" placeholder="Explain ..." />
            </label>

            <label>
              Question 3
              <input type="text" name="q3" placeholder="True or False: ..." />
            </label>

          </fieldset>
        </div>
      </details>

      <details>
        <summary class="section-title">Grade Submissions</summary>
        <div class="section">
          <label>
            Student Email
            <input type="email" name="gradeEmail" placeholder="student@example.com" />
          </label>

          <label>
            Assignment
            <select name="gradeAssignment">
              <option>Quiz 1</option>
              <option>Homework 1</option>
            </select>
          </label>

          <label class="inline">
            <span>Score</span>
            <input type="number" name="score" min="0" max="100" placeholder="e.g. 85" />
          </label>

          <label>
            Feedback
            <textarea name="feedback" rows="3" placeholder="Quick feedback for student"></textarea>
          </label>

          <div class="note">This is a manual grading box. For bulk grading, use CSV upload on server side.</div>
        </div>
      </details>

      <details>
        <summary class="section-title">Send Scores</summary>
        <div class="section">
          <label class="inline">
            <input type="checkbox" name="sendEmail" value="yes" />
            <span>Send scores to students by email</span>
          </label>

          <label class="inline">
            <input type="checkbox" name="includeFeedback" value="yes" />
            <span>Include feedback in email</span>
          </label>

          <label>
            Message (optional)
            <textarea name="scoreMessage" rows="3" placeholder="Optional message to include with scores"></textarea>
          </label>
        </div>
      </details>

      <div class="actions">
        <button type="submit" class="btn primary">Save / Submit</button>
        <button type="reset" class="btn">Reset</button>
      </div>
    </form>

    <footer class="footer">Built with ❤️ — modify fields to match your backend API.</footer>
  </main>   
  );
}

export default Teacher;