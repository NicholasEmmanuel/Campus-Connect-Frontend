// Mobile nav toggle
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

navToggle.addEventListener("click", () => {
  nav.classList.toggle("nav-menu-open");
});

// Dynamic hero tabs content
const heroTabs = document.querySelectorAll(".hero-card-tab");
const heroList = document.getElementById("heroList");
const heroHighlight = document.getElementById("heroHighlight");

const heroData = {
  groups: {
    list: [
      "DSA Crash Group · CSE 2nd year · 18 members",
      "Engineering Maths-2 Doubt Solvers · 27 members",
      "Physics Lab Viva Prep · 9 members"
    ],
    highlightTitle: "Match with the right study buddies",
    highlightText:
      "Create or join groups based on subjects and exams. Set meeting times, share topics, and keep everything in sync.",
    meta: ["Upcoming: DSA Mid-sem", "Today · 7:30 PM"],
    footer: "Automatic reminders sent 30 min before a group study."
  },
  chat: {
    list: [
      "#dsa-assignments · 4 new messages",
      "#semester-3-general · Pin: Quiz on Friday",
      "#hostel-block-A · 2 new announcements"
    ],
    highlightTitle: "Course-based channels, not spammy chats",
    highlightText:
      "Each subject, batch, and club gets its own clean channel. Mute what you don't need, follow what matters.",
    meta: ["New replies in #dsa-assignments", "Last message: 2 min ago"],
    footer: "Typing indicators, mentions, and pinned doubts."
  },
  resources: {
    list: [
      "DBMS · Mid-sem Paper · 2023 (PDF)",
      "Maths-III · Important Derivations (Notes)",
      "OS · Previous Year Question Bank"
    ],
    highlightTitle: "All your papers in one place",
    highlightText:
      "Previous year question papers, topper notes, and important PDFs — searchable by subject, year, and tags.",
    meta: ["Recently uploaded: OS 2024 PYQ", "By: 4th year seniors"],
    footer: "Add your own notes and mark as public or private."
  }
};

function renderHeroTab(tabKey) {
  const data = heroData[tabKey];

  heroList.innerHTML = data.list
    .map(
      (item) => `
      <li>
        <div class="hero-list-bullet"></div>
        <span>${item}</span>
      </li>
    `
    )
    .join("");

  heroHighlight.innerHTML = `
    <div>
      <strong>${data.highlightTitle}</strong>
      <p class="hero-highlight-text">
        ${data.highlightText}
      </p>
    </div>
    <div class="hero-highlight-meta">
      <span>${data.meta[0]}</span>
      <span>${data.meta[1]}</span>
    </div>
    <p class="hero-highlight-footer">
      ${data.footer}
    </p>
  `;
}

heroTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    heroTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const tabKey = tab.getAttribute("data-tab");
    renderHeroTab(tabKey);
  });
});

// Initial tab
renderHeroTab("groups");

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
