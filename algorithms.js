// --- ALGORITHM 1: Insertion Sort (Adding tasks by Deadline) ---
function insertTaskSorted(tasksArray, newTask) {
    tasksArray.push(newTask);
    let i = tasksArray.length - 1;
    // Shift elements to keep the array sorted by deadline date
    while (i > 0 && new Date(tasksArray[i - 1].deadline) > new Date(tasksArray[i].deadline)) {
        let temp = tasksArray[i];
        tasksArray[i] = tasksArray[i - 1];
        tasksArray[i - 1] = temp;
        i--;
    }
    return tasksArray;
}

// --- ALGORITHM 2: Linear Search (By Task Name) ---
function linearSearchByName(tasksArray, query) {
    let results = [];
    query = query.toLowerCase();
    for (let i = 0; i < tasksArray.length; i++) {
        if (tasksArray[i].name.toLowerCase().includes(query)) {
            results.push(tasksArray[i]);
        }
    }
    return results;
}

// --- ALGORITHM 3: Selection Sort (By Priority) ---
function selectionSortByPriority(tasksArray) {
    const priorityValues = { "High": 3, "Medium": 2, "Low": 1 };
    let arr = [...tasksArray]; 

    for (let i = 0; i < arr.length - 1; i++) {
        let maxIdx = i;
        for (let j = i + 1; j < arr.length; j++) {
            if (priorityValues[arr[j].priority] > priorityValues[arr[maxIdx].priority]) {
                maxIdx = j;
            }
        }
        let temp = arr[maxIdx];
        arr[maxIdx] = arr[i];
        arr[i] = temp;
    }
    return arr;
}

// --- ALGORITHM 4: Bubble Sort (By Deadline) ---
function bubbleSortByDeadline(tasksArray) {
    let arr = [...tasksArray];
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (new Date(arr[j].deadline) > new Date(arr[j + 1].deadline)) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}

// --- ALGORITHM 5: Counting Algorithm (Analysis) ---
function countTaskStats(tasksArray) {
    let stats = { total: tasksArray.length, completed: 0, upcoming: 0, missed: 0 };
    let today = new Date();
    today.setHours(0,0,0,0); // Reset time to midnight for accurate comparison

    for (let i = 0; i < tasksArray.length; i++) {
        if (tasksArray[i].status === "Completed") {
            stats.completed++;
        } else {
            let deadlineDate = new Date(tasksArray[i].deadline);
            if (deadlineDate < today) {
                stats.missed++;
            } else {
                stats.upcoming++;
            }
        }
    }
    return stats;
}

// --- ALGORITHM 6: Greedy Algorithm (Critical Task Detection) ---
// Finds the pending task with the most urgent deadline
function getCriticalTask(tasksArray) {
    let criticalTask = null;
    let earliestDate = null;

    for (let i = 0; i < tasksArray.length; i++) {
        if (tasksArray[i].status !== "Completed") {
            let currentDeadline = new Date(tasksArray[i].deadline);
            if (earliestDate === null || currentDeadline < earliestDate) {
                earliestDate = currentDeadline;
                criticalTask = tasksArray[i];
            }
        }
    }
    return criticalTask;
}