
let currentTab = "all";


// let interviewList =[];
// let rejectedList =[];

let total = document.getElementById('totalCount');
let interview = document.getElementById('interviewCount');
let rejected = document.getElementById('rejectedCount');
const available = document.getElementById('available');

const allCardSection = document.getElementById('cards-container');
const interviewContainer = document.getElementById('interview-container');
const rejectContainer = document.getElementById('reject-container');
const emptyState = document.getElementById("empty-state")

const tabActive = ["bg-blue-400", "text-white"];
const tabInActive = ["bg-white", "text-black"]




function calculateCount() {
    const counts = {
        all: allCardSection.children.length,
        interview: interviewContainer.children.length,
        rejected: rejectContainer.children.length
    };

    total.innerText = counts["all"];
    interview.innerText = counts["interview"];
    rejected.innerText = counts["rejected"];
    available.innerText = counts[currentTab];

    if (counts[currentTab] < 1) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden")
    }

};
calculateCount();


function switchTab(page) {
    currentTab = page;
    const tabs = ["all", "interview", "rejected"];

    allCardSection.classList.add("hidden");
    interviewContainer.classList.add("hidden");
    rejectContainer.classList.add("hidden");


    for (const tab of tabs) {
        const tabName = document.getElementById('tab_' + tab);
        if (tab === page) {
            tabName.classList.remove(...tabInActive);
            tabName.classList.add(...tabActive);
        } else {
            tabName.classList.remove(...tabActive);
            tabName.classList.add(...tabInActive);
        }
    }

    emptyState.classList.add("hidden")


    if (page === "all") {
        allCardSection.classList.remove("hidden");
        if (allCardSection.children.length < 1) {
            emptyState.classList.remove("hidden")
        }
    } else if (page === "interview") {
        interviewContainer.classList.remove("hidden");
        if (interviewContainer.children.length < 1) {
            emptyState.classList.remove("hidden")
        }
    } else if (page === "rejected") {
        rejectContainer.classList.remove("hidden");
        if (rejectContainer.children.length < 1) {
            emptyState.classList.remove("hidden")
        }
    }
};

calculateCount();

document.getElementById("jobs-container").addEventListener("click", function (event) {
    const clickElement = event.target;
    const card = clickElement.closest(".job-card");
    const parent = card.parentNode;
    const status = card.querySelector(".status");

    if (clickElement.classList.contains("interview")) {
        status.innerText = "Interviewed";
        interviewContainer.appendChild(card);
    }
    if (clickElement.classList.contains("rejected")) {
        status.innerText = "Rejected";
        rejectContainer.appendChild(card);

    }
    if (clickElement.classList.contains("delete")) {
        parent.removeChild(card);

    }
    calculateCount();
});

calculateCount();
switchTab("all");
