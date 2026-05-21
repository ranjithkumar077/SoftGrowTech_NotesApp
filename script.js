/**
 * AETHERNOTES PREMIUM APP - DYNAMIC CONTROLLER
 * Features: LocalStorage synchronization, Pinned priority, Dynamic color cards, Animated deletion, Search & Filtering, Import/Export
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. DYNAMIC COLOR SCHEME CONFIGURATION
    const COLORS = [
        { id: "blue", accent: "#3b82f6", light: "rgba(147, 197, 253, 0.18)" },
        { id: "green", accent: "#10b981", light: "rgba(167, 243, 208, 0.18)" },
        { id: "yellow", accent: "#f59e0b", light: "rgba(253, 230, 138, 0.18)" },
        { id: "pink", accent: "#ec4899", light: "rgba(251, 207, 232, 0.18)" },
        { id: "purple", accent: "#8b5cf6", light: "rgba(221, 214, 254, 0.18)" }
    ];

    // Mock Demo Data for First Time Premium Experience
    const DEMO_NOTES = [
        {
            id: "demo-1",
            title: "💡 Creative Brainstorm",
            text: "Welcome to AetherNotes! This is a premium note taking application.\n\n- Try toggling Light/Dark theme above\n- Use pastel color circles below to change sticky color themes\n- Star-pin notes to keep them at the top\n- Filter categories with the tags below the header!",
            category: "Idea",
            color: COLORS[4], // purple
            pinned: true,
            date: "May 21, 2026, 01:50 PM"
        },
        {
            id: "demo-2",
            title: "💼 SoftGrowTech Internship Task",
            text: "Task checklist:\n1. Build Responsive Slider [COMPLETED] \n2. Build Notes App with LocalStorage [IN PROGRESS]\n3. Style components using premium CSS variables [COMPLETED]\n4. Add search, tag filters, character counter, JSON imports, and animated transitions! [COMPLETED]",
            category: "Work",
            color: COLORS[0], // blue
            pinned: true,
            date: "May 21, 2026, 01:52 PM"
        },
        {
            id: "demo-3",
            title: "🏠 Weekend Groceries",
            text: "Need to grab:\n- Fresh organic fruits (Avocados, Berries)\n- Oat milk and almond milk\n- Matcha green tea powder\n- Dark chocolate 85%",
            category: "Personal",
            color: COLORS[2], // yellow
            pinned: false,
            date: "May 20, 2026, 06:10 PM"
        }
    ];

    // State Variables
    let notes = [];
    let selectedColor = COLORS[0]; // Default blue
    let selectedEditColor = COLORS[0];
    let isPinned = false;
    let isEditPinned = false;
    let currentFilter = "All";
    let editingNoteId = null;

    // DOM Elements
    const noteTitle = document.getElementById("noteTitle");
    const noteText = document.getElementById("noteText");
    const noteCategory = document.getElementById("noteCategory");
    const notePinBtn = document.getElementById("notePinBtn");
    const colorPalette = document.getElementById("colorPalette");
    const addBtn = document.getElementById("addBtn");
    const clearEditorBtn = document.getElementById("clearEditorBtn");
    const charCount = document.getElementById("charCount");
    
    // Notes Grid & Filters
    const notesContainer = document.getElementById("notesContainer");
    const filterControls = document.getElementById("filterControls");
    const emptyState = document.getElementById("emptyState");
    const searchBar = document.getElementById("searchBar");
    const clearSearchBtn = document.getElementById("clearSearchBtn");

    // Stats Meters
    const totalNotesCount = document.getElementById("totalNotesCount");
    const pinnedNotesCount = document.getElementById("pinnedNotesCount");
    const notesCategoryCount = document.getElementById("notesCategoryCount");

    // Modals
    const editModal = document.getElementById("editModal");
    const closeEditModalBtn = document.getElementById("closeEditModalBtn");
    const editTitle = document.getElementById("editTitle");
    const editText = document.getElementById("editText");
    const editCategory = document.getElementById("editCategory");
    const editPinBtn = document.getElementById("editPinBtn");
    const editColorPalette = document.getElementById("editColorPalette");
    const saveEditBtn = document.getElementById("saveEditBtn");
    const cancelEditBtn = document.getElementById("cancelEditBtn");

    // Utility Controls
    const themeToggle = document.getElementById("themeToggle");
    const exportData = document.getElementById("exportData");
    const importDataBtn = document.getElementById("importDataBtn");
    const importDataFile = document.getElementById("importDataFile");

    /* ==========================================================================
       2. INITIALIZATION CONTROLS
       ========================================================================== */
    function init() {
        // Load notes from local storage or set demo data
        const storedNotes = localStorage.getItem("aether-notes");
        if (storedNotes) {
            notes = JSON.parse(storedNotes);
        } else {
            notes = [...DEMO_NOTES];
            saveToStorage();
        }

        // Initialize theme preference
        const savedTheme = localStorage.getItem("aether-notes-theme") || "dark-theme";
        setTheme(savedTheme);

        // Build Circle Color Palettes
        buildColorPalette(colorPalette, "composer");
        buildColorPalette(editColorPalette, "editor");

        // Display current board
        displayNotes();
        setupEventListeners();
    }

    /* ==========================================================================
       3. PALETTE BUILDERS
       ========================================================================== */
    function buildColorPalette(container, mode) {
        container.innerHTML = "";
        COLORS.forEach(color => {
            const option = document.createElement("div");
            option.classList.add("color-option");
            option.style.backgroundColor = color.accent;
            option.title = `${color.id.toUpperCase()} Theme`;
            
            // Initial Select setup
            if (mode === "composer" && color.id === selectedColor.id) {
                option.classList.add("selected");
            }

            option.addEventListener("click", () => {
                const siblings = container.querySelectorAll(".color-option");
                siblings.forEach(sib => sib.classList.remove("selected"));
                option.classList.add("selected");
                
                if (mode === "composer") {
                    selectedColor = color;
                } else {
                    selectedEditColor = color;
                }
            });
            container.appendChild(option);
        });
    }

    /* ==========================================================================
       4. DISPLAY & RENDERING GRID ENGINE
       ========================================================================== */
    function displayNotes() {
        notesContainer.innerHTML = "";
        
        // Filter Notes
        let filteredNotes = notes.filter(note => {
            // Apply Search
            const searchQuery = searchBar.value.trim().toLowerCase();
            const matchesSearch = 
                note.title.toLowerCase().includes(searchQuery) ||
                note.text.toLowerCase().includes(searchQuery) ||
                note.category.toLowerCase().includes(searchQuery);

            if (!matchesSearch) return false;

            // Apply Tags Filter
            if (currentFilter === "All") return true;
            if (currentFilter === "Pinned") return note.pinned;
            return note.category === currentFilter;
        });

        // Double Sorting Engine: 1st Pinned status (highest priority), 2nd Chronological Timestamp Descending
        filteredNotes.sort((a, b) => {
            if (a.pinned && !b.pinned) return -1;
            if (!a.pinned && b.pinned) return 1;
            return new Date(b.date) - new Date(a.date);
        });

        // Update Statistics Counters
        updateStats();

        // Control Empty Board Frame
        if (filteredNotes.length === 0) {
            emptyState.style.display = "flex";
        } else {
            emptyState.style.display = "none";
        }

        // Draw note cards into Grid
        filteredNotes.forEach(note => {
            const card = document.createElement("article");
            card.classList.add("note-card");
            card.dataset.id = note.id;
            
            // Assign custom color tokens
            card.style.setProperty("--card-accent", note.color.accent);
            card.style.setProperty("--card-light-tint", note.color.light);

            // XSS Safe strings escape
            const safeTitle = escapeHTML(note.title || "Untitled");
            const safeText = escapeHTML(note.text).replace(/\n/g, "<br>");
            const safeTag = escapeHTML(note.category);

            card.innerHTML = `
                <div class="note-header">
                    <h3 class="note-title">${safeTitle}</h3>
                    ${note.pinned ? '<span class="note-pin-indicator" title="Pinned Note"><i class="fas fa-star"></i></span>' : ''}
                </div>
                <div class="note-body">${safeText}</div>
                <div class="note-footer">
                    <div class="note-meta">
                        <span class="note-tag">${safeTag}</span>
                        <span class="note-date">${note.date}</span>
                    </div>
                    <div class="note-actions">
                        <button class="note-action-btn edit-btn" title="Edit Note" aria-label="Edit Note"><i class="fas fa-pen"></i></button>
                        <button class="note-action-btn delete-btn" title="Delete Note" aria-label="Delete Note"><i class="fas fa-trash-alt"></i></button>
                    </div>
                </div>
            `;

            // Bind in-card events securely (preventing global function scope clashes)
            card.querySelector(".edit-btn").addEventListener("click", () => openEditModal(note.id));
            card.querySelector(".delete-btn").addEventListener("click", () => deleteNoteAnimated(note.id, card));

            notesContainer.appendChild(card);
        });
    }

    function updateStats() {
        totalNotesCount.textContent = notes.length;
        pinnedNotesCount.textContent = notes.filter(n => n.pinned).length;
        
        // Count unique category tags
        const activeCategories = new Set(notes.map(n => n.category));
        notesCategoryCount.textContent = activeCategories.size;
    }

    /* ==========================================================================
       5. CORE NOTE DATA OPERATIONS (CRUD)
       ========================================================================== */
    
    // ADD NEW NOTE
    function addNote() {
        const bodyText = noteText.value.trim();
        const titleText = noteTitle.value.trim() || "Untitled Note";

        if (!bodyText) {
            // Visual feedback: shake card if user attempts empty submission
            const editorCard = document.querySelector(".editor-card");
            editorCard.style.animation = "none";
            setTimeout(() => {
                editorCard.style.animation = "shake 0.4s ease";
            }, 10);
            return;
        }

        // Setup date layout: "May 21, 2026, 01:50 PM"
        const formattedDate = getFormattedTimestamp();

        const newNote = {
            id: "note-" + Date.now(),
            title: titleText,
            text: bodyText,
            category: noteCategory.value,
            color: selectedColor,
            pinned: isPinned,
            date: formattedDate
        };

        notes.unshift(newNote);
        saveToStorage();
        
        // Reset Editor
        resetComposer();
        displayNotes();
    }

    // ANIMATED GRADUAL DELETION
    function deleteNoteAnimated(id, cardElement) {
        // Toggle deletion class to fire keyframes
        cardElement.classList.add("deleting");
        
        // Await collapse animation completion before deleting state
        setTimeout(() => {
            notes = notes.filter(note => note.id !== id);
            saveToStorage();
            displayNotes();
        }, 400); // matches CSS deleting duration
    }

    // EDIT OPEN DIALOG
    function openEditModal(id) {
        const note = notes.find(n => n.id === id);
        if (!note) return;

        editingNoteId = id;
        editTitle.value = note.title;
        editText.value = note.text;
        editCategory.value = note.category;
        
        // Set Pin states
        isEditPinned = note.pinned;
        updateEditPinBtnState();

        // Highlight active color circles
        selectedEditColor = note.color;
        const colorOptions = editColorPalette.querySelectorAll(".color-option");
        colorOptions.forEach((option, idx) => {
            option.classList.remove("selected");
            if (COLORS[idx].id === note.color.id) {
                option.classList.add("selected");
            }
        });

        editModal.classList.add("open");
    }

    function saveNoteEdit() {
        const titleVal = editTitle.value.trim() || "Untitled Note";
        const textVal = editText.value.trim();

        if (!textVal) return;

        notes = notes.map(note => {
            if (note.id === editingNoteId) {
                return {
                    ...note,
                    title: titleVal,
                    text: textVal,
                    category: editCategory.value,
                    color: selectedEditColor,
                    pinned: isEditPinned,
                    date: getFormattedTimestamp() // update modified stamp
                };
            }
            return note;
        });

        saveToStorage();
        closeEditModal();
        displayNotes();
    }

    function closeEditModal() {
        editModal.classList.remove("open");
        editingNoteId = null;
    }

    /* ==========================================================================
       6. DYNAMIC HELPER UTILITIES
       ========================================================================== */
    function getFormattedTimestamp() {
        const now = new Date();
        const dateOptions = { month: 'short', day: 'numeric', year: 'numeric' };
        const timeOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
        
        const dateStr = now.toLocaleDateString('en-US', dateOptions);
        const timeStr = now.toLocaleTimeString('en-US', timeOptions);
        
        return `${dateStr}, ${timeStr}`;
    }

    function resetComposer() {
        noteTitle.value = "";
        noteText.value = "";
        noteCategory.selectedIndex = 0;
        isPinned = false;
        notePinBtn.classList.remove("pinned");
        notePinBtn.innerHTML = '<i class="far fa-star"></i> Pin';
        
        // Reset composer color circle to blue
        selectedColor = COLORS[0];
        const options = colorPalette.querySelectorAll(".color-option");
        options.forEach(opt => opt.classList.remove("selected"));
        if (options[0]) options[0].classList.add("selected");

        // Reset character count label
        charCount.textContent = "0";
        charCount.style.color = "var(--text-muted)";
    }

    function saveToStorage() {
        localStorage.setItem("aether-notes", JSON.stringify(notes));
    }

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    /* Theme Controls */
    function setTheme(theme) {
        const body = document.body;
        const icon = themeToggle.querySelector("i");
        
        if (theme === "light-theme") {
            body.classList.remove("dark-theme");
            body.classList.add("light-theme");
            icon.className = "fas fa-sun";
            themeToggle.title = "Switch to Dark Mode";
            localStorage.setItem("aether-notes-theme", "light-theme");
        } else {
            body.classList.remove("light-theme");
            body.classList.add("dark-theme");
            icon.className = "fas fa-moon";
            themeToggle.title = "Switch to Light Mode";
            localStorage.setItem("aether-notes-theme", "dark-theme");
        }
    }

    function toggleTheme() {
        if (document.body.classList.contains("light-theme")) {
            setTheme("dark-theme");
        } else {
            setTheme("light-theme");
        }
    }

    /* Pinned Indicators Toggles */
    function toggleComposerPin() {
        isPinned = !isPinned;
        if (isPinned) {
            notePinBtn.classList.add("pinned");
            notePinBtn.innerHTML = '<i class="fas fa-star"></i> Pinned';
        } else {
            notePinBtn.classList.remove("pinned");
            notePinBtn.innerHTML = '<i class="far fa-star"></i> Pin';
        }
    }

    function toggleEditPin() {
        isEditPinned = !isEditPinned;
        updateEditPinBtnState();
    }

    function updateEditPinBtnState() {
        if (isEditPinned) {
            editPinBtn.classList.add("pinned");
            editPinBtn.innerHTML = '<i class="fas fa-star"></i> Pinned';
        } else {
            editPinBtn.classList.remove("pinned");
            editPinBtn.innerHTML = '<i class="far fa-star"></i> Pin';
        }
    }

    /* ==========================================================================
       7. FILE DATA IMPORT / EXPORT CONTROLS
       ========================================================================== */
    function exportNotesJSON() {
        if (notes.length === 0) return;
        
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(notes, null, 2));
        const downloadAnchor = document.createElement("a");
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", "aethernotes_backup_" + Date.now() + ".json");
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
    }

    function triggerImportFile() {
        importDataFile.click();
    }

    function handleImportFile(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                const parsedNotes = JSON.parse(event.target.result);
                if (Array.isArray(parsedNotes)) {
                    // Check base shape validation
                    const valid = parsedNotes.every(note => note.id && note.title && note.text && note.category && note.color);
                    if (valid) {
                        notes = [...parsedNotes, ...notes];
                        // Remove duplicates by ID
                        const uniqueMap = new Map();
                        notes.forEach(note => uniqueMap.set(note.id, note));
                        notes = Array.from(uniqueMap.values());

                        saveToStorage();
                        displayNotes();
                    } else {
                        throw new Error("Invalid notes file structure");
                    }
                } else {
                    throw new Error("Notes file must be a JSON array");
                }
            } catch (err) {
                // Shake header search bar to indicate parse error
                const header = document.querySelector(".app-header");
                header.style.animation = "none";
                setTimeout(() => {
                    header.style.animation = "shake 0.4s ease";
                }, 10);
            }
        };
        reader.readAsText(file);
        // Clear input value so same file can be re-imported
        importDataFile.value = "";
    }

    /* ==========================================================================
       8. CONTROLLERS & EVENT ATTACHMENTS
       ========================================================================== */
    function setupEventListeners() {
        // Compose triggers
        addBtn.addEventListener("click", addNote);
        clearEditorBtn.addEventListener("click", resetComposer);
        notePinBtn.addEventListener("click", toggleComposerPin);

        // Inputs character count meters
        noteText.addEventListener("input", (e) => {
            const count = e.target.value.length;
            charCount.textContent = count;
            if (count > 900) {
                charCount.style.color = "#ef4444"; // alert close to cap
            } else {
                charCount.style.color = "var(--text-muted)";
            }
        });

        // Search controllers
        searchBar.addEventListener("input", () => {
            if (searchBar.value.trim().length > 0) {
                clearSearchBtn.style.display = "block";
            } else {
                clearSearchBtn.style.display = "none";
            }
            displayNotes();
        });
        clearSearchBtn.addEventListener("click", () => {
            searchBar.value = "";
            clearSearchBtn.style.display = "none";
            displayNotes();
        });

        // Filter Pills mapping
        filterControls.addEventListener("click", (e) => {
            const pill = e.target.closest(".filter-pill");
            if (!pill) return;

            const pills = filterControls.querySelectorAll(".filter-pill");
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");

            currentFilter = pill.dataset.filter;
            displayNotes();
        });

        // Modal triggers
        closeEditModalBtn.addEventListener("click", closeEditModal);
        cancelEditBtn.addEventListener("click", closeEditModal);
        saveEditBtn.addEventListener("click", saveNoteEdit);
        editPinBtn.addEventListener("click", toggleEditPin);
        editModal.addEventListener("click", (e) => {
            if (e.target === editModal) closeEditModal();
        });

        // Utility Triggers
        themeToggle.addEventListener("click", toggleTheme);
        exportData.addEventListener("click", exportNotesJSON);
        importDataBtn.addEventListener("click", triggerImportFile);
        importDataFile.addEventListener("change", handleImportFile);

        // Escape shortcuts modal
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && editModal.classList.contains("open")) {
                closeEditModal();
            }
        });
    }

    // Shake animation injection (for forms warning/shaking feedback)
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-6px); }
            40%, 80% { transform: translateX(6px); }
        }
    `;
    document.head.appendChild(styleSheet);

    // KICK OFF EXECUTION
    init();
});
