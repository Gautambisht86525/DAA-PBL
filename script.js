// --- 1. FIREBASE CONFIGURATION ---
// PASTE YOUR FIREBASE CONFIG HERE
const firebaseConfig = {
  apiKey: "AIzaSyDz7-EVxnyBOoaWOckg2HlCovKYoRuEmXA",
  authDomain: "deadline-intelligence.firebaseapp.com",
  projectId: "deadline-intelligence",
  storageBucket: "deadline-intelligence.firebasestorage.app",
  messagingSenderId: "1065044165137",
  appId: "1:1065044165137:web:78dc357746256813fb67b0"
};

// Initialize Firebase (Only if not already initialized to prevent errors)
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
let currentUserEmail = null;
let userTasks = []; // Holds the tasks for the current user

// --- 2. AUTHENTICATION STATE OBSERVER ---
auth.onAuthStateChanged((user) => {
    const isAuthPage = window.location.pathname.includes("index.html") || window.location.pathname.includes("register.html");
    
    if (user) {
        currentUserEmail = user.email;
        if (isAuthPage) window.location.href = "dashboard.html";
        else initDashboard(); // Load tasks if on dashboard
    } else {
        if (!isAuthPage) window.location.href = "index.html"; // Redirect to login
    }
});

// --- 3. LOGIN & REGISTER LOGIC ---
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("regEmail").value;
        const pass = document.getElementById("regPassword").value;
        if (pass !== document.getElementById("confirmPassword").value) return alert("Passwords mismatch!");
        auth.createUserWithEmailAndPassword(email, pass).catch(err => alert(err.message));
    });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value;
        const pass = document.getElementById("loginPassword").value;
        auth.signInWithEmailAndPassword(email, pass).catch(err => alert("Invalid Credentials!"));
    });
}

// --- 4. DASHBOARD LOGIC ---
function initDashboard() {
    // Load tasks from LocalStorage specific to this user's email
    const storedTasks = localStorage.getItem("tasks_" + currentUserEmail);
    userTasks = storedTasks ? JSON.parse(storedTasks) : [];
    updateUI(userTasks);

    // Logout Button
    document.getElementById("logoutBtn").addEventListener("click", () => auth.signOut());

    // Add Task Button
    document.getElementById("addTaskForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const newTask = {
            id: Date.now(), // Generate unique ID
            name: document.getElementById("taskName").value,
            deadline: document.getElementById("taskDeadline").value,
            priority: document.getElementById("taskPriority").value,
            status: "Pending"
        };
        // Use Algorithm 1: Insertion Sort
        userTasks = insertTaskSorted(userTasks, newTask);
        saveAndRender();
        document.getElementById("addTaskForm").reset();
    });

    // Search Button (Algorithm 2: Linear Search)
    document.getElementById("searchBtn").addEventListener("click", () => {
        const query = document.getElementById("searchInput").value;
        const filteredTasks = linearSearchByName(userTasks, query);
        updateUI(filteredTasks); // Only show searched items
    });

    // Sort by Priority (Algorithm 3: Selection Sort)
    document.getElementById("sortPriorityBtn").addEventListener("click", () => {
        userTasks = selectionSortByPriority(userTasks);
        saveAndRender();
    });

    // Sort by Deadline (Algorithm 4: Bubble Sort)
    document.getElementById("sortDeadlineBtn").addEventListener("click", () => {
        userTasks = bubbleSortByDeadline(userTasks);
        saveAndRender();
    });
}

// Helper: Save to Storage and Render
function saveAndRender() {
    localStorage.setItem("tasks_" + currentUserEmail, JSON.stringify(userTasks));
    updateUI(userTasks);
}

// Helper: Toggle Status
function toggleTaskStatus(id) {
    const taskIndex = userTasks.findIndex(t => t.id === id);
    if (taskIndex > -1) {
        userTasks[taskIndex].status = userTasks[taskIndex].status === "Pending" ? "Completed" : "Pending";
        saveAndRender();
    }
}

// Update the entire user interface
function updateUI(tasksToRender) {
    const tbody = document.getElementById("taskTableBody");
    tbody.innerHTML = ""; // Clear table

    // Render Table
    tasksToRender.forEach(task => {
        const tr = document.createElement("tr");
        const btnClass = task.status === "Pending" ? "status-pending" : "status-completed";
        tr.innerHTML = `
            <td>#${task.id.toString().slice(-4)}</td>
            <td>${task.name}</td>
            <td>${task.deadline}</td>
            <td>${task.priority}</td>
            <td><button class="status-btn ${btnClass}" onclick="toggleTaskStatus(${task.id})">${task.status}</button></td>
            <td><button class="btn danger-btn" onclick="deleteTask(${task.id})">Del</button></td>
        `;
        tbody.appendChild(tr);
    });

    // Update Stats (Algorithm 5: Counting)
    const stats = countTaskStats(userTasks);
    document.getElementById("statTotal").innerText = stats.total;
    document.getElementById("statCompleted").innerText = stats.completed;
    document.getElementById("statUpcoming").innerText = stats.upcoming;
    document.getElementById("statMissed").innerText = stats.missed;

    // Update Critical Task (Algorithm 6: Greedy)
    const critical = getCriticalTask(userTasks);
    const alertBox = document.getElementById("criticalTaskAlert");
    if (critical) {
        alertBox.innerHTML = `🚨 <strong>Critical Task:</strong> ${critical.name} (Due: ${critical.deadline})`;
        alertBox.style.display = "block";
    } else {
        alertBox.style.display = "none";
    }
}

function deleteTask(id) {
    userTasks = userTasks.filter(t => t.id !== id);
    saveAndRender();
}