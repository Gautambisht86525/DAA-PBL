# 📅 Deadline Intelligence System

An algorithm-driven web application designed to help users **manage tasks, track deadlines, analyze task status, and identify critical upcoming work** using fundamental **Data Structures and Algorithms (DAA)** concepts.

The project combines a practical task-management interface with algorithmic implementations such as **Insertion Sort, Selection Sort, Bubble Sort, Linear Search, Counting-based analysis, and a Greedy approach**.

---

## 📌 About the Project

The **Deadline Intelligence System** is a task and deadline management application developed as a **Design and Analysis of Algorithms (DAA) project**.

Instead of only storing tasks, the system applies different algorithms to organize, search, and analyze task data.

Users can create tasks with:

* Task name
* Deadline
* Priority
* Completion status

The system then analyzes these tasks to provide useful information such as:

* Total tasks
* Completed tasks
* Upcoming tasks
* Missed tasks
* Most critical pending task
* Tasks matching a search query
* Tasks sorted by deadline
* Tasks sorted by priority

---

## ✨ Features

### 📝 Task Management

Users can add tasks with:

* Task name
* Deadline
* Priority

Priority levels include:

```text
High
Medium
Low
```

---

### 🔍 Task Searching

The application provides task searching by name using **Linear Search**.

For example:

```text
Search:
Assignment
```

The system checks the task list and displays matching tasks.

---

### 📅 Deadline Sorting

Tasks can be organized according to their deadlines.

The project demonstrates sorting algorithms for deadline-based organization.

---

### 🚦 Priority Sorting

Tasks can be sorted according to priority:

```text
High
  ↓
Medium
  ↓
Low
```

This helps users identify important tasks quickly.

---

### 📊 Task Statistics

The dashboard displays:

* **Total Tasks**
* **Completed Tasks**
* **Upcoming Tasks**
* **Missed Tasks**

The statistics are calculated dynamically from the task data.

---

### 🚨 Critical Task Detection

The system identifies the most urgent pending task using a **Greedy approach**.

The algorithm searches for the pending task with the earliest deadline.

Example:

```text
Task A → 20 Aug
Task B → 16 Aug
Task C → 25 Aug
```

The system identifies:

```text
Task B
```

as the critical task because it has the earliest pending deadline.

---

## 🧠 Algorithms Implemented

One of the main objectives of this project is to demonstrate the practical application of DAA concepts.

### 1. Insertion Sort

Used to maintain tasks in **deadline order** when a new task is inserted.

```text
Time Complexity:
Best Case    → O(n)
Average Case → O(n²)
Worst Case   → O(n²)
```

---

### 2. Linear Search

Used to search for tasks by their name.

```text
Time Complexity:
Best Case    → O(1)
Average Case → O(n)
Worst Case   → O(n)
```

---

### 3. Selection Sort

Used to organize tasks according to their priority.

```text
Time Complexity:
Best Case    → O(n²)
Average Case → O(n²)
Worst Case   → O(n²)
```

---

### 4. Bubble Sort

Used for deadline-based sorting and demonstrates the classic comparison-based sorting approach.

```text
Time Complexity:
Best Case    → O(n)
Average Case → O(n²)
Worst Case   → O(n²)
```

---

### 5. Counting-Based Task Analysis

The application iterates through tasks and counts:

```text
Total
Completed
Upcoming
Missed
```

This provides the statistics shown on the dashboard.

---

### 6. Greedy Algorithm

The system uses a greedy approach to identify the **critical pending task**.

At each step, it considers the pending task with the earliest deadline as the most urgent task.

---

## 🏗️ System Workflow

```text
                    ┌─────────────────────┐
                    │        User         │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │  Add / Manage Task  │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │     Task Dataset    │
                    └──────────┬──────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
              ▼                ▼                ▼
         Searching         Sorting          Analysis
              │                │                │
              ▼                ▼                ▼
       Linear Search    Insertion Sort     Task Statistics
                        Selection Sort     Critical Task
                        Bubble Sort
              │                │                │
              └────────────────┼────────────────┘
                               ▼
                    ┌─────────────────────┐
                    │     Dashboard       │
                    └─────────────────────┘
```

---

## 🛠️ Technologies Used

### Frontend

* **HTML5**
* **CSS3**
* **JavaScript**

### Authentication

* **Firebase Authentication**

### External Services

* Firebase JavaScript SDK

---

## 📁 Project Structure

```text
Deadline-Intelligence-System/
│
├── algorithms.js
├── dashboard.html
├── index.html
├── register.html
├── script.js
├── style.css
└── README.md
```

### File Description

| File             | Purpose                               |
| ---------------- | ------------------------------------- |
| `index.html`     | Login page                            |
| `register.html`  | User registration page                |
| `dashboard.html` | Main task-management dashboard        |
| `algorithms.js`  | DAA algorithm implementations         |
| `script.js`      | Application logic and task management |
| `style.css`      | Application styling                   |
| `README.md`      | Project documentation                 |

---

## 🚀 How to Run

### 1. Clone the Repository

```bash
git clone https://github.com/Gautambisht98/DAA-PBL.git
```

### 2. Open the Project

```bash
cd DAA-PBL
```

### 3. Run the Application

Open:

```text
index.html
```

in a modern web browser.

You can also open the project using **Visual Studio Code** and use the **Live Server** extension.

---

## 🔐 Authentication

The application includes Firebase Authentication functionality.

Users can:

* Register an account
* Log in
* Access the task dashboard
* Log out

The dashboard includes Firebase Authentication integration through the Firebase JavaScript SDK.

---

## 📊 Example

Suppose the user creates these tasks:

| Task             | Deadline | Priority | Status    |
| ---------------- | -------- | -------- | --------- |
| DSA Assignment   | 18 Aug   | High     | Pending   |
| Chemistry Notes  | 20 Aug   | Medium   | Pending   |
| Java Practical   | 15 Aug   | High     | Completed |
| Maths Assignment | 16 Aug   | High     | Pending   |

The system can determine:

```text
Total Tasks     → 4
Completed       → 1
Upcoming        → 2
Missed          → 0
```

The critical pending task would be:

```text
Maths Assignment
```

because it has the earliest pending deadline.

---

## 🎯 Project Objectives

The main objectives of the project are:

* Apply DAA concepts to a practical application
* Demonstrate different sorting algorithms
* Demonstrate searching algorithms
* Analyze task deadlines
* Identify critical tasks
* Provide useful task statistics
* Build an interactive web-based DAA project
* Connect theoretical algorithms with a real-world use case

---

## 📚 Learning Outcomes

This project provides practical understanding of:

* Algorithm design
* Searching algorithms
* Sorting algorithms
* Greedy algorithms
* Time complexity
* Space complexity
* Data organization
* JavaScript implementation of algorithms
* DOM manipulation
* Event handling
* Firebase Authentication
* Web application development

---

## ⏱️ Algorithm Complexity Summary

| Algorithm            |  Best | Average | Worst |
| -------------------- | ----: | ------: | ----: |
| Insertion Sort       |  O(n) |   O(n²) | O(n²) |
| Linear Search        |  O(1) |    O(n) |  O(n) |
| Selection Sort       | O(n²) |   O(n²) | O(n²) |
| Bubble Sort          |  O(n) |   O(n²) | O(n²) |
| Task Analysis        |  O(n) |    O(n) |  O(n) |
| Greedy Critical Task |  O(n) |    O(n) |  O(n) |

---

## ⚠️ Limitations

This project is primarily an **educational DAA project**.

Current limitations include:

* The application uses a relatively simple task model.
* The search functionality uses Linear Search.
* Sorting algorithms are implemented for educational demonstration rather than maximum performance.
* Critical-task detection is based primarily on the earliest deadline.
* It does not currently implement advanced scheduling algorithms.
* It is not intended to replace professional project-management software.

---

## 🔮 Future Improvements

Possible future improvements include:

* Binary Search for faster task retrieval
* Merge Sort and Quick Sort comparison
* Hash-table-based task lookup
* Task categories
* Recurring tasks
* Notifications and reminders
* Calendar integration
* Task dependency graphs
* Advanced scheduling algorithms
* Priority + deadline based scoring
* Analytics dashboard
* Persistent cloud task storage
* Mobile-friendly Progressive Web App
* Task completion analytics
* Algorithm performance comparison

---

## 🎓 DAA Concepts Demonstrated

```text
Data Structures & Algorithms
            │
            ├── Searching
            │     └── Linear Search
            │
            ├── Sorting
            │     ├── Insertion Sort
            │     ├── Selection Sort
            │     └── Bubble Sort
            │
            ├── Analysis
            │     └── Task Statistics
            │
            └── Greedy Approach
                  └── Critical Task Detection
```

---

## 👨‍💻 Author

**Gautam Bisht**

GitHub: [@Gautambisht98](https://github.com/Gautambisht98)

---

## ⭐ Support

If you found this project useful for learning **Data Structures and Algorithms**, consider giving the repository a ⭐.

---

## 📌 Project Status

**Status:** Completed / Educational Project

The project demonstrates the application of fundamental DAA algorithms in a practical **deadline and task management system**.
