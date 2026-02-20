let taskId = 1;

let workers = [
    { id: 1, status: "active", load: 0 },
    { id: 2, status: "active", load: 0 },
    { id: 3, status: "active", load: 0 }
];

let tasks = [];

function log(message) {
    const logs = document.getElementById("logs");
    logs.innerHTML += `<div>${message}</div>`;
}

function renderWorkers() {
    const container = document.getElementById("workers");
    container.innerHTML = "";
    workers.forEach(w => {
        container.innerHTML += 
        `<div class="worker">
            Worker ${w.id} - Status: ${w.status} - Load: ${w.load}
        </div>`;
    });
}

function renderTasks() {
    const container = document.getElementById("tasks");
    container.innerHTML = "";
    tasks.forEach(t => {
        container.innerHTML += 
        `<div class="task">
            Task ${t.id} - ${t.status} - Retries: ${t.retries}
        </div>`;
    });
}

function addTask() {
    tasks.push({
        id: taskId++,
        status: "pending",
        retries: 0,
        assignedWorker: null
    });
    log("New task added.");
    renderTasks();
}

function simulateFailure() {
    let activeWorkers = workers.filter(w => w.status === "active");
    if (activeWorkers.length === 0) return;

    let randomWorker = activeWorkers[Math.floor(Math.random() * activeWorkers.length)];
    randomWorker.status = "down";
    log(`Worker ${randomWorker.id} failed.`);
    renderWorkers();
}

function scheduler() {
    tasks.forEach(task => {
        if (task.status === "pending") {
            let availableWorkers = workers
                .filter(w => w.status === "active")
                .sort((a, b) => a.load - b.load);

            if (availableWorkers.length > 0) {
                let worker = availableWorkers[0];
                task.status = "running";
                task.assignedWorker = worker.id;
                worker.load++;
                log(`Task ${task.id} assigned to Worker ${worker.id}`);

                setTimeout(() => completeTask(task, worker), 2000);
            }
        }
    });

    renderWorkers();
    renderTasks();
}

function completeTask(task, worker) {
    if (worker.status === "down") {
        task.status = "pending";
        task.retries++;
        worker.load--;
        log(`Task ${task.id} failed. Retrying...`);

        if (task.retries > 3) {
            task.status = "failed";
            log(`Task ${task.id} permanently failed.`);
        }
    } else {
        task.status = "completed";
        worker.load--;
        log(`Task ${task.id} completed successfully.`);
    }

    renderWorkers();
    renderTasks();
}

setInterval(scheduler, 3000);

renderWorkers();
renderTasks();