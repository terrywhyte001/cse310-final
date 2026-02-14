# Video Recording Script & Checklist

## Assignment Requirement
Create a video that includes:
1. ✅ **Your face visible** (camera on)
2. ✅ **Demo of software running** (show features)
3. ✅ **Code walkthrough** (explain how it works)

**Recommended Length:** 5-10 minutes  
**Format:** MP4, MOV, or upload to YouTube/Loom

---

## Pre-Recording Checklist

### Technical Setup
- [ ] Camera positioned to show your face
- [ ] Screen sharing/recording software ready (OBS, Zoom, Loom, etc.)
- [ ] Microphone tested (clear audio)
- [ ] Browser with app open at localhost or GitHub Pages
- [ ] Code editor (VS Code) with all files ready
- [ ] Good lighting for camera
- [ ] Quiet environment
- [ ] Close unnecessary browser tabs/applications

### Preparation
- [ ] Practice run-through (1-2 times)
- [ ] Notes/outline ready
- [ ] Examples of tasks to add during demo
- [ ] Know which code sections to highlight

---

## Video Script Outline

### Introduction (30 seconds)
**[Face visible on camera]**

> "Hello! My name is [Your Name], and today I'm going to demonstrate my Task Management Application that I built for [Course Name]. This project demonstrates user input validation, localStorage data persistence, dynamic DOM manipulation, and responsive design."

---

### Part 1: Application Demo (2-3 minutes)
**[Screen share: Show app running]**
**[Keep face visible in corner if possible]**

#### Demo Script:

**Show Overview:**
> "Let me start by giving you a tour of the application. At the top we have the main header, below that is our task input form, then we have search and filter options, statistics showing our task counts, and finally the task list area."

**Add a Task:**
> "Let me add a new task. I'll enter a title - 'Complete assignment video' - add a description, set the priority to high, and set a due date for tomorrow. When I click Add Task, you can see it appears immediately in the list below."

**Show Features:**
> "Notice the task has a red indicator bar on the left showing high priority. I can mark it complete by checking this box - see how it gets crossed out and grayed out. The statistics at the top automatically update."

**Edit Task:**
> "If I click Edit, the form populates with the task details, and I can modify anything. Let's change the priority to medium and update it. The changes appear immediately."

**Search & Filter:**
> "The search feature lets me find tasks by typing - watch as the list filters in real-time. I can also filter by All tasks, Active tasks, or Completed tasks using these buttons."

**Delete Task:**
> "Finally, I can delete a task by clicking the delete button, which prompts for confirmation to prevent accidents."

**Show Persistence:**
> "One key feature is data persistence. Let me refresh the page... see? All our tasks are still here because they're saved in localStorage."

**Show Responsive Design:**
> "The app is fully responsive. Let me resize the browser window to show how it adapts to different screen sizes - from desktop, to tablet, to mobile view."

---

### Part 2: Code Walkthrough (4-5 minutes)
**[Screen share: Open code editor]**
**[Face still visible]**

#### HTML Walkthrough
**[Open index.html]**

> "Let me walk through the code structure. Starting with the HTML file, I've created a semantic structure with:"
> - "A main container for the entire app"
> - "A header section"
> - "A form with multiple input types - text, textarea, select, and date"
> - "Form validation attributes like 'required' and 'maxlength'"
> - "Search and filter sections"
> - "Statistics display area"
> - "And the task list container where tasks are dynamically rendered"

**Highlight Accessibility:**
> "I've included proper labels for all inputs, and semantic HTML for accessibility."

---

#### CSS Walkthrough
**[Open styles.css, scroll to show sections]**

> "In the CSS file, which is over 500 lines, I've organized everything into clear sections:"
> - "CSS variables for consistent theming"
> - "Form styling with focus states and transitions"
> - "Button styles with hover effects"
> - "Task card styling with priority color coding"
> - "And most importantly, media queries for responsive design"

**Show Responsive Code:**
> "Here are the media queries - I have breakpoints at 768px for tablets and 480px for mobile devices. On mobile, the layout switches from multi-column to single-column, and touch targets get larger for better usability."

---

#### JavaScript Walkthrough
**[Open app.js]**

> "The JavaScript file contains over 450 lines of well-commented code. Let me highlight the key sections:"

**Data Structure:**
> "At the top, I define global variables including the tasks array which stores all our tasks, and DOM element references for efficient access."

**Show Key Functions:**

1. **Form Handling:**
   > "The handleFormSubmit function processes form submissions. It validates the input, then either adds a new task or updates an existing one depending on whether we're in edit mode."

2. **Validation:**
   > "The validateForm function checks that the title isn't empty and meets minimum length requirements, displaying error messages if needed."

3. **CRUD Operations:**
   > "I have separate functions for each operation - addTask creates a new task object with a unique ID, updateTask modifies existing tasks, deleteTask removes them with confirmation, and toggleTaskComplete changes the completion status."

4. **Rendering:**
   > "The renderTasks function is crucial - it gets the filtered tasks, generates HTML for each one, and updates the DOM. I use template literals to create the HTML structure dynamically."

5. **LocalStorage:**
   > "For data persistence, saveTasksToStorage serializes the tasks array to JSON and stores it in localStorage. loadTasksFromStorage retrieves it when the app loads. I've included error handling for storage failures."

6. **Filtering:**
   > "The getFilteredTasks function handles both the filter buttons and search - it filters tasks by completion status and searches the title and description for matches."

**Show Utilities:**
> "I've also created utility functions like:"
> - "generateUniqueId for creating task IDs"
> - "formatDate for displaying dates nicely"
> - "isOverdue for highlighting overdue tasks"
> - "escapeHtml to prevent XSS attacks"
> - "debounce to optimize search performance"

---

### Conclusion (30 seconds)
**[Face visible on camera]**

> "This project demonstrates all the required module objectives: user input and validation, localStorage data persistence, dynamic DOM manipulation, and responsive design. The application is fully functional, well-documented with over 100 lines of comments, and deployed on GitHub Pages. Thank you for watching!"

**[Hold for 2 seconds, then end recording]**

---

## Recording Options

### Option 1: Loom (Recommended - Easiest)
1. Go to [loom.com](https://loom.com)
2. Install browser extension or desktop app
3. Click "New Video"
4. Select "Screen + Camera"
5. Record and share link

### Option 2: Zoom
1. Start a meeting by yourself
2. Click "Share Screen"
3. Enable "Share computer sound"
4. Click "Record"
5. Do your presentation
6. Stop recording - file saves locally

### Option 3: OBS Studio (Advanced)
1. Download OBS Studio (free)
2. Add "Display Capture" + "Video Capture Device"
3. Position camera overlay
4. Click "Start Recording"
5. Export as MP4

### Option 4: Windows Game Bar (Built-in)
1. Press `Windows + G`
2. Click "Capture" widget
3. Click "Start Recording"
4. Record your demo
5. Stop recording - saves to Videos/Captures

---

## Post-Recording Checklist

- [ ] Watch video to verify quality
- [ ] Check that your face is visible
- [ ] Verify audio is clear
- [ ] Confirm all features demonstrated
- [ ] Ensure code walkthrough is complete
- [ ] Upload to required platform
- [ ] Get shareable link
- [ ] Post link to Microsoft Teams
- [ ] Include link in assignment submission

---

## Tips for Success

### Do's ✅
- Speak clearly and at moderate pace
- Show enthusiasm for your project
- Explain WHY you made certain choices
- Point out challenging aspects you overcame
- Mention how you met each requirement
- Keep it concise but thorough

### Don'ts ❌
- Don't read code line-by-line
- Don't rush through sections
- Don't apologize for your code
- Don't include long pauses or mistakes (re-record if needed)
- Don't forget to show your face!

---

## Example Time Breakdown

| Section | Time | Content |
|---------|------|---------|
| Introduction | 0:30 | Name, course, project overview |
| Feature Demo | 3:00 | Show all features working |
| HTML Walkthrough | 1:00 | Structure and semantic markup |
| CSS Walkthrough | 1:30 | Styling and responsive design |
| JS Walkthrough | 3:00 | Main functions and logic |
| Conclusion | 0:30 | Summary and thank you |
| **Total** | **9:30** | **Perfect length!** |

---

## Sample Video Links to Reference

Look up "coding project demo" on YouTube to see examples of:
- Good pacing
- Screen layout
- How to explain code
- Professional presentation style

---

**Good luck with your recording! You've got this! 🎥**
