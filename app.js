/*
 * Task Management App - JavaScript
 * Author: [Your Name]
 * Date: February 14, 2026
 * Description: Main JavaScript file handling all task management functionality
 * including create, read, update, delete operations with localStorage persistence
 */

// ==================== Global Variables and State ====================
let tasks = []; // Array to store all tasks
let editingTaskId = null; // Track which task is being edited (null if adding new task)
let currentFilter = 'all'; // Current filter state: 'all', 'active', or 'completed'

// ==================== DOM Element References ====================
// Form elements
const taskForm = document.getElementById('taskForm');
const taskTitleInput = document.getElementById('taskTitle');
const taskDescriptionInput = document.getElementById('taskDescription');
const taskPrioritySelect = document.getElementById('taskPriority');
const taskDueDateInput = document.getElementById('taskDueDate');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const cancelBtn = document.getElementById('cancelBtn');

// Display elements
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');

// Statistics elements
const totalTasksElement = document.getElementById('totalTasks');
const activeTasksElement = document.getElementById('activeTasks');
const completedTasksElement = document.getElementById('completedTasks');

// Error display element
const titleError = document.getElementById('titleError');

// ==================== Initialization ====================
/**
 * Initialize the application when DOM is fully loaded
 * Loads tasks from localStorage and sets up event listeners
 */
document.addEventListener('DOMContentLoaded', function() {
    loadTasksFromStorage();
    setupEventListeners();
    renderTasks();
    updateStatistics();
});

// ==================== Event Listeners Setup ====================
/**
 * Set up all event listeners for the application
 * Includes form submission, search, filter, and button clicks
 */
function setupEventListeners() {
    // Form submission handler
    taskForm.addEventListener('submit', handleFormSubmit);
    
    // Cancel button handler
    cancelBtn.addEventListener('click', resetForm);
    
    // Search input handler with debouncing
    searchInput.addEventListener('input', debounce(handleSearch, 300));
    
    // Filter button handlers
    filterButtons.forEach(button => {
        button.addEventListener('click', handleFilterChange);
    });
}

// ==================== Task Operations ====================

/**
 * Handle form submission for both adding and updating tasks
 * Validates input and either creates new task or updates existing one
 * @param {Event} e - The form submit event
 */
function handleFormSubmit(e) {
    e.preventDefault(); // Prevent default form submission
    
    // Validate form inputs
    if (!validateForm()) {
        return;
    }
    
    // Get form values
    const title = taskTitleInput.value.trim();
    const description = taskDescriptionInput.value.trim();
    const priority = taskPrioritySelect.value;
    const dueDate = taskDueDateInput.value;
    
    if (editingTaskId !== null) {
        // Update existing task
        updateTask(editingTaskId, title, description, priority, dueDate);
    } else {
        // Create new task
        addTask(title, description, priority, dueDate);
    }
    
    // Reset form and refresh display
    resetForm();
    renderTasks();
    updateStatistics();
}

/**
 * Validate form inputs before submission
 * Ensures task title is not empty and meets requirements
 * @returns {boolean} True if form is valid, false otherwise
 */
function validateForm() {
    const title = taskTitleInput.value.trim();
    
    // Check if title is empty
    if (title === '') {
        titleError.textContent = 'Task title is required';
        taskTitleInput.focus();
        return false;
    }
    
    // Check minimum length
    if (title.length < 3) {
        titleError.textContent = 'Task title must be at least 3 characters';
        taskTitleInput.focus();
        return false;
    }
    
    // Clear error message if validation passes
    titleError.textContent = '';
    return true;
}

/**
 * Add a new task to the tasks array
 * @param {string} title - Task title
 * @param {string} description - Task description
 * @param {string} priority - Task priority (low, medium, high)
 * @param {string} dueDate - Due date in YYYY-MM-DD format
 */
function addTask(title, description, priority, dueDate) {
    // Create new task object
    const newTask = {
        id: generateUniqueId(), // Generate unique ID for the task
        title: title,
        description: description,
        priority: priority,
        dueDate: dueDate,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    // Add to tasks array
    tasks.push(newTask);
    
    // Save to localStorage
    saveTasksToStorage();
}

/**
 * Update an existing task
 * @param {string} id - Task ID to update
 * @param {string} title - New task title
 * @param {string} description - New task description
 * @param {string} priority - New task priority
 * @param {string} dueDate - New due date
 */
function updateTask(id, title, description, priority, dueDate) {
    // Find task by ID
    const taskIndex = tasks.findIndex(task => task.id === id);
    
    if (taskIndex !== -1) {
        // Update task properties while keeping completed status and ID
        tasks[taskIndex] = {
            ...tasks[taskIndex],
            title: title,
            description: description,
            priority: priority,
            dueDate: dueDate
        };
        
        // Save to localStorage
        saveTasksToStorage();
    }
}

/**
 * Delete a task from the tasks array
 * @param {string} id - Task ID to delete
 */
function deleteTask(id) {
    // Confirm deletion with user
    if (confirm('Are you sure you want to delete this task?')) {
        // Filter out the task to delete
        tasks = tasks.filter(task => task.id !== id);
        
        // Save to localStorage
        saveTasksToStorage();
        
        // Refresh display
        renderTasks();
        updateStatistics();
    }
}

/**
 * Toggle task completion status
 * @param {string} id - Task ID to toggle
 */
function toggleTaskComplete(id) {
    // Find task by ID
    const task = tasks.find(task => task.id === id);
    
    if (task) {
        // Toggle completed status
        task.completed = !task.completed;
        
        // Save to localStorage
        saveTasksToStorage();
        
        // Refresh display
        renderTasks();
        updateStatistics();
    }
}

/**
 * Prepare form for editing an existing task
 * @param {string} id - Task ID to edit
 */
function editTask(id) {
    // Find task by ID
    const task = tasks.find(task => task.id === id);
    
    if (task) {
        // Populate form with task data
        taskTitleInput.value = task.title;
        taskDescriptionInput.value = task.description;
        taskPrioritySelect.value = task.priority;
        taskDueDateInput.value = task.dueDate;
        
        // Update UI for edit mode
        editingTaskId = id;
        btnText.textContent = 'Update Task';
        cancelBtn.style.display = 'inline-block';
        
        // Scroll to form
        taskForm.scrollIntoView({ behavior: 'smooth' });
        taskTitleInput.focus();
    }
}

/**
 * Reset form to initial state
 * Clears all inputs and exits edit mode
 */
function resetForm() {
    taskForm.reset();
    editingTaskId = null;
    btnText.textContent = 'Add Task';
    cancelBtn.style.display = 'none';
    titleError.textContent = '';
}

// ==================== Display and Rendering ====================

/**
 * Render all tasks based on current filter and search
 * Main function that updates the task list display
 */
function renderTasks() {
    // Get filtered tasks
    const filteredTasks = getFilteredTasks();
    
    // Show/hide empty state
    if (filteredTasks.length === 0) {
        taskList.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    // Generate HTML for all tasks
    taskList.innerHTML = filteredTasks.map(task => createTaskHTML(task)).join('');
    
    // Attach event listeners to task elements
    attachTaskEventListeners();
}

/**
 * Create HTML markup for a single task
 * @param {Object} task - Task object to render
 * @returns {string} HTML string for the task
 */
function createTaskHTML(task) {
    const overdueClass = isOverdue(task.dueDate) && !task.completed ? 'overdue' : '';
    const completedClass = task.completed ? 'completed' : '';
    
    return `
        <div class="task-item priority-${task.priority} ${completedClass}" data-task-id="${task.id}">
            <div class="task-header">
                <input 
                    type="checkbox" 
                    class="task-checkbox" 
                    ${task.completed ? 'checked' : ''}
                    data-task-id="${task.id}"
                >
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                <div class="task-actions">
                    <button class="task-btn edit-btn" data-task-id="${task.id}">Edit</button>
                    <button class="task-btn delete-btn" data-task-id="${task.id}">Delete</button>
                </div>
            </div>
            ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
            <div class="task-meta">
                <span class="task-priority ${task.priority}">${task.priority.toUpperCase()}</span>
                ${task.dueDate ? `<span class="task-date ${overdueClass}">📅 ${formatDate(task.dueDate)}</span>` : ''}
            </div>
        </div>
    `;
}

/**
 * Attach event listeners to dynamically created task elements
 * Sets up checkbox, edit, and delete button handlers
 */
function attachTaskEventListeners() {
    // Checkbox change handlers
    document.querySelectorAll('.task-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            toggleTaskComplete(this.dataset.taskId);
        });
    });
    
    // Edit button handlers
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', function() {
            editTask(this.dataset.taskId);
        });
    });
    
    // Delete button handlers
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function() {
            deleteTask(this.dataset.taskId);
        });
    });
}

/**
 * Update statistics display (total, active, completed tasks)
 * Calculates and displays current task counts
 */
function updateStatistics() {
    const total = tasks.length;
    const active = tasks.filter(task => !task.completed).length;
    const completed = tasks.filter(task => task.completed).length;
    
    totalTasksElement.textContent = total;
    activeTasksElement.textContent = active;
    completedTasksElement.textContent = completed;
}

// ==================== Filtering and Searching ====================

/**
 * Get filtered tasks based on current filter and search query
 * @returns {Array} Filtered array of tasks
 */
function getFilteredTasks() {
    let filtered = tasks;
    
    // Apply status filter
    if (currentFilter === 'active') {
        filtered = filtered.filter(task => !task.completed);
    } else if (currentFilter === 'completed') {
        filtered = filtered.filter(task => task.completed);
    }
    
    // Apply search filter
    const searchQuery = searchInput.value.trim().toLowerCase();
    if (searchQuery) {
        filtered = filtered.filter(task => {
            return task.title.toLowerCase().includes(searchQuery) ||
                   task.description.toLowerCase().includes(searchQuery);
        });
    }
    
    return filtered;
}

/**
 * Handle filter button click
 * @param {Event} e - Click event
 */
function handleFilterChange(e) {
    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    e.target.classList.add('active');
    
    // Update current filter
    currentFilter = e.target.dataset.filter;
    
    // Re-render tasks
    renderTasks();
}

/**
 * Handle search input
 * Triggers task re-rendering with search filter
 */
function handleSearch() {
    renderTasks();
}

// ==================== LocalStorage Operations ====================

/**
 * Save tasks array to localStorage
 * Persists data between browser sessions
 */
function saveTasksToStorage() {
    try {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving tasks to localStorage:', error);
        alert('Failed to save tasks. Please check your browser settings.');
    }
}

/**
 * Load tasks from localStorage
 * Retrieves saved tasks when application starts
 */
function loadTasksFromStorage() {
    try {
        const storedTasks = localStorage.getItem('tasks');
        if (storedTasks) {
            tasks = JSON.parse(storedTasks);
        }
    } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
        tasks = [];
    }
}

// ==================== Utility Functions ====================

/**
 * Generate a unique ID for new tasks
 * Uses timestamp and random number for uniqueness
 * @returns {string} Unique ID
 */
function generateUniqueId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Format date for display
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {string} Formatted date string
 */
function formatDate(dateString) {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

/**
 * Check if a date is overdue
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {boolean} True if date is in the past
 */
function isOverdue(dateString) {
    if (!dateString) return false;
    
    const dueDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return dueDate < today;
}

/**
 * Escape HTML to prevent XSS attacks
 * @param {string} text - Text to escape
 * @returns {string} Escaped text safe for HTML
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Debounce function to limit rate of function calls
 * Used for search input to avoid excessive re-rendering
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// ==================== Export for Testing (Optional) ====================
// Uncomment if you want to test these functions
// if (typeof module !== 'undefined' && module.exports) {
//     module.exports = {
//         addTask,
//         updateTask,
//         deleteTask,
//         toggleTaskComplete,
//         validateForm,
//         generateUniqueId,
//         formatDate,
//         isOverdue
//     };
// }
