// ========================================
// STUDYSPHERE LAUNCHPAD
// DAILY CHECK-IN SYSTEM
// ========================================


// ========================================
// FIND DAILY CHECK-IN ELEMENTS
// ========================================

const checkboxes = document.querySelectorAll(
    '.daily-checkin input[type="checkbox"]'
);

const progressText = document.querySelector(
    '.progress-text'
);

const progressFill = document.querySelector(
    '.progress-fill'
);

const completeMessage = document.querySelector(
    '.mission-complete-message'
);

const endMissionButton = document.querySelector(
    '.checkin-btn'
);


// ========================================
// UPDATE PROGRESS
// ========================================

function updateProgress() {

    const total = checkboxes.length;

    const completed = document.querySelectorAll(
        '.daily-checkin input[type="checkbox"]:checked'
    ).length;

    let percentage = 0;

    if (total > 0) {

        percentage = Math.round(
            (completed / total) * 100
        );

    }


    // Update percentage text

    if (progressText) {

        progressText.textContent =
            percentage + "% Completed";

    }


    // Update progress bar

    if (progressFill) {

        progressFill.style.width =
            percentage + "%";

    }


    // Mission complete message

    if (completeMessage) {

        if (percentage === 100) {

            completeMessage.style.display =
                "block";

        } else {

            completeMessage.style.display =
                "none";

        }

    }

}


// ========================================
// SAVE CHECKBOXES
// ========================================

function saveCheckIn() {

    checkboxes.forEach(function(checkbox, index) {

        localStorage.setItem(
            "missionCheck" + index,
            checkbox.checked
        );

    });

}


// ========================================
// LOAD CHECKBOXES
// ========================================

function loadCheckIn() {

    checkboxes.forEach(function(checkbox, index) {

        const savedState =
            localStorage.getItem(
                "missionCheck" + index
            );

        if (savedState === "true") {

            checkbox.checked = true;

        } else {

            checkbox.checked = false;

        }

    });

}


// ========================================
// DAILY RESET
// ========================================

function checkNewDay() {

    const today =
        new Date().toDateString();

    const savedDate =
        localStorage.getItem(
            "missionDate"
        );


    // First visit

    if (!savedDate) {

        localStorage.setItem(
            "missionDate",
            today
        );

        return;

    }


    // New day

    if (savedDate !== today) {

        checkboxes.forEach(
            function(checkbox, index) {

                localStorage.removeItem(
                    "missionCheck" + index
                );

                checkbox.checked = false;

            }
        );
        localStorage.removeItem("todayMission");

        localStorage.setItem(
            "missionDate",
            today
        );

    }

}


// ========================================
// CHECKBOX EVENTS
// ========================================

checkboxes.forEach(function(checkbox) {

    checkbox.addEventListener(
        "change",
        function() {

            saveCheckIn();

            updateProgress();

        }
    );

});


// ========================================
// END TODAY'S MISSION
// ========================================

if (endMissionButton) {

    endMissionButton.addEventListener(
        "click",
        function() {

            const total =
                checkboxes.length;

            const completed =
                document.querySelectorAll(
                    '.daily-checkin input[type="checkbox"]:checked'
                ).length;


            if (completed === total && total > 0) {

                endMissionButton.textContent =
                    "🌙 Mission Completed";

                endMissionButton.disabled =
                    true;


                if (completeMessage) {

                    completeMessage.innerHTML = `
                        <h3>🎉 Mission Complete!</h3>
                        <p>
                            Today's mission has been successfully completed.
                        </p>
                    `;

                    completeMessage.style.display =
                        "block";

                }

            } else {

                if (completeMessage) {

                    completeMessage.innerHTML = `
                        <h3>⚠️ Mission Not Ready</h3>
                        <p>
                            Complete all Daily Check-In missions before ending today's mission.
                        </p>
                    `;

                    completeMessage.style.display =
                        "block";

                }

            }

        }
    );

}


// ========================================
// START LAUNCHPAD
// ========================================

// Check whether this is a new day

checkNewDay();

// Load saved checkboxes

loadCheckIn();

// Calculate current progress

updateProgress();

// ========================================
// BEGIN MISSION
// ========================================

const missionPurposeInput = document.querySelector(
    '.briefing-card input'
);

const missionStatus = document.querySelector(
    '.briefing-card .status'
);

const launchButton = document.querySelector(
    '.briefing-card .launch-btn'
);


if (launchButton) {

    launchButton.addEventListener(
        "click",
        function() {

            const purpose =
                missionPurposeInput.value.trim();


            if (purpose === "") {

                missionPurposeInput.focus();

                return;

            }


            // Save mission

            localStorage.setItem(
                "todayMission",
                purpose
            );


            // Change status

            missionStatus.textContent =
                "Mission Active";

            missionStatus.classList.remove(
                "ready"
            );

            missionStatus.classList.add(
                "active"
            );


            // Change button

            launchButton.textContent =
                "🛑 Mission In Progress";

        }
    );

}
// ========================================
// LOAD TODAY'S MISSION
// ========================================

const savedMission =
    localStorage.getItem("todayMission");

if (savedMission && missionPurposeInput) {

    missionPurposeInput.value =
        savedMission;

    missionStatus.textContent =
        "Mission Active";

    missionStatus.classList.remove(
        "ready"
    );

    missionStatus.classList.add(
        "active"
    );

    launchButton.textContent =
        "🛑 Mission In Progress";

}

// ========================================
// DISPLAY ACTIVE MISSION
// ========================================

const activeMissionText = document.querySelector(
    '.active-mission-text'
);

function displayActiveMission() {

    const mission =
        localStorage.getItem("todayMission");

    if (mission && activeMissionText) {

        activeMissionText.textContent =
            mission;

    }

}

displayActiveMission();

// ========================================
// SAVE MISSION BOARD
// ========================================

const missionInputs = document.querySelectorAll(
    '.mission-input'
);

missionInputs.forEach(function(input, index) {

    input.addEventListener("input", function() {

        localStorage.setItem(
            "boardMission" + index,
            input.value
        );

    });

});
// ========================================
// LOAD MISSION BOARD
// ========================================

missionInputs.forEach(function(input, index) {

    const savedMission =
        localStorage.getItem(
            "boardMission" + index
        );

    if (savedMission !== null) {

        input.value = savedMission;

    }

});