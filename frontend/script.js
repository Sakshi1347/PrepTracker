const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

const questionsContainer = document.getElementById("questions-container");
const experiencesContainer = document.getElementById("experiences-container");
const companyFilter = document.getElementById("companyFilter");
const roleFilter = document.getElementById("roleFilter");

const renderQuestions = (questions) => {
  if (!questionsContainer) return;
  questionsContainer.innerHTML = "";

  if (!questions.length) {
    questionsContainer.innerHTML = "<div class=\"empty-state\">No questions available.</div>";
    return;
  }

  questions.forEach((question) => {
    const card = document.createElement("article");
    card.className = "question-card";

    const title = document.createElement("h3");
    title.textContent = question.title;

    const platform = document.createElement("div");
    platform.className = "question-meta";
    platform.textContent = `Platform: ${question.platform}`;

    const topic = document.createElement("div");
    topic.className = "question-meta";
    topic.textContent = `Topic: ${question.topic}`;

    const difficulty = document.createElement("div");
    difficulty.className = "question-meta";
    difficulty.textContent = `Difficulty: ${question.difficulty}`;

    const link = document.createElement("a");
    link.className = "link-button";
    link.textContent = "Practice Link";
    link.href = question.link || "#";
    link.target = "_blank";
    link.rel = "noreferrer";

    card.appendChild(title);
    card.appendChild(platform);
    card.appendChild(topic);
    card.appendChild(difficulty);
    card.appendChild(link);

    questionsContainer.appendChild(card);
  });
};

let practiceQuestions = [];

const renderExperiences = (experiences) => {
  if (!experiencesContainer) return;
  experiencesContainer.innerHTML = "";

  const visibleExperiences = experiences.filter(
    (experience) => !experience.summary?.includes("Final result: Rejected")
  );

  if (!visibleExperiences.length) {
    experiencesContainer.innerHTML = "<div class=\"empty-state\">No interview experiences found.</div>";
    return;
  }

  visibleExperiences.forEach((experience) => {
    const card = document.createElement("article");
    card.className = "experience-card";

    const title = document.createElement("h3");
    title.textContent = experience.title;

    const company = document.createElement("div");
    company.className = "experience-meta";
    company.textContent = `Company: ${experience.company}`;

    const role = document.createElement("div");
    role.className = "experience-meta";
    role.textContent = `Role: ${experience.role} • ${experience.experience_level}`;

    const platform = document.createElement("div");
    platform.className = "experience-meta";
    platform.textContent = `Platform: ${experience.platform} • Difficulty: ${experience.difficulty}`;

    const summary = document.createElement("div");
    summary.className = "experience-summary";
    summary.textContent = experience.summary;

    card.appendChild(title);
    card.appendChild(company);
    card.appendChild(role);
    card.appendChild(platform);
    card.appendChild(summary);

    experiencesContainer.appendChild(card);
  });
};

const buildExperienceQuery = () => {
  const params = new URLSearchParams();
  if (companyFilter && companyFilter.value) {
    params.append("company", companyFilter.value);
  }
  if (roleFilter && roleFilter.value) {
    params.append("role", roleFilter.value);
  }
  const query = params.toString();
  return query ? `?${query}` : "";
};

const loadExperiences = async () => {
  if (!experiencesContainer) return;

  try {
    const response = await fetch(`http://localhost:3000/experiences${buildExperienceQuery()}`);
    const data = await response.json();
    renderExperiences(Array.isArray(data) ? data : []);
  } catch (error) {
    experiencesContainer.innerHTML = "<div class=\"empty-state\">No interview experiences found.</div>";
  }
};

const populateExperienceFilters = (experiences) => {
  if (!companyFilter || !roleFilter) return;

  const companies = new Set();
  const roles = new Set();

  experiences.forEach((exp) => {
    if (exp.company) companies.add(exp.company);
    if (exp.role) roles.add(exp.role);
  });

  companyFilter.innerHTML = "<option value=\"\">All Companies</option>";
  Array.from(companies)
    .sort()
    .forEach((company) => {
      const option = document.createElement("option");
      option.value = company;
      option.textContent = company;
      companyFilter.appendChild(option);
    });

  roleFilter.innerHTML = "<option value=\"\">All Roles</option>";
  Array.from(roles)
    .sort()
    .forEach((role) => {
      const option = document.createElement("option");
      option.value = role;
      option.textContent = role;
      roleFilter.appendChild(option);
    });
};

const initExperienceFilters = async () => {
  if (!companyFilter || !roleFilter) return;
  try {
    const response = await fetch("http://localhost:3000/experiences");
    const data = await response.json();
    populateExperienceFilters(Array.isArray(data) ? data : []);
  } catch (error) {
    companyFilter.innerHTML = "<option value=\"\">All Companies</option>";
    roleFilter.innerHTML = "<option value=\"\">All Roles</option>";
  }
};

if (companyFilter) {
  companyFilter.addEventListener("change", () => {
    loadExperiences();
  });
}

if (roleFilter) {
  roleFilter.addEventListener("change", () => {
    loadExperiences();
  });
}

initExperienceFilters();
loadExperiences();

const subjectFilter = document.getElementById("subjectFilter");
const topicFilter = document.getElementById("topicFilter");
const difficultyFilter = document.getElementById("difficultyFilter");
const questionsEmpty = document.getElementById("questionsEmpty");

const loadQuestions = async () => {
  if (!questionsContainer) return;

  try {
    const response = await fetch("http://localhost:3000/questions");
    const data = await response.json();
    practiceQuestions = Array.isArray(data) ? data : [];
    updateTopicOptions(subjectFilter ? subjectFilter.value : "All");
    applyFilters();
  } catch (error) {
    questionsContainer.innerHTML = "<div class=\"empty-state\">No questions available.</div>";
  }
};

const updateTopicOptions = (subject) => {
  if (!topicFilter) return;
  const topics = new Set();
  practiceQuestions.forEach((question) => {
    if (subject === "All" || question.subject === subject) {
      if (question.topic) topics.add(question.topic);
    }
  });

  topicFilter.innerHTML = "<option value=\"All\">All</option>";
  Array.from(topics)
    .sort()
    .forEach((topic) => {
      const option = document.createElement("option");
      option.value = topic;
      option.textContent = topic;
      topicFilter.appendChild(option);
    });
};

const renderQuestionCards = (data) => {
  if (!questionsContainer || !questionsEmpty) return;
  questionsContainer.innerHTML = "";

  if (!data.length) {
    questionsEmpty.classList.remove("is-hidden");
    return;
  }

  questionsEmpty.classList.add("is-hidden");

  data.forEach((question) => {
    const card = document.createElement("article");
    card.className = "question-card";

    const title = document.createElement("h3");
    title.textContent = question.title;

    const badgeWrap = document.createElement("div");
    badgeWrap.className = "badge-row";

    const subject = document.createElement("span");
    subject.className = "badge badge-subject";
    subject.textContent = question.subject;

    const difficulty = document.createElement("span");
    difficulty.className = "badge badge-difficulty";
    difficulty.textContent = question.difficulty;

    badgeWrap.appendChild(subject);
    badgeWrap.appendChild(difficulty);

    const meta = document.createElement("div");
    meta.className = "question-meta";
    meta.textContent = `Topic: ${question.topic}`;

    const checkboxWrap = document.createElement("label");
    checkboxWrap.className = "question-meta";
    checkboxWrap.textContent = "Completed ";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "completion-checkbox";

    checkboxWrap.appendChild(checkbox);

    const link = document.createElement("a");
    link.className = "link-button";
    link.textContent = "Practice Link";
    link.href = question.link || "#";
    link.target = "_blank";
    link.rel = "noreferrer";

    card.appendChild(title);
    card.appendChild(badgeWrap);
    card.appendChild(meta);
    card.appendChild(checkboxWrap);
    card.appendChild(link);
    questionsContainer.appendChild(card);
  });
};

const applyFilters = () => {
  if (!subjectFilter || !topicFilter) return;
  const selectedSubject = subjectFilter.value;
  const selectedTopic = topicFilter.value;
  const selectedDifficulty = difficultyFilter ? difficultyFilter.value : "All";

  subjectFilter.classList.toggle("filter-active", selectedSubject !== "All");
  topicFilter.classList.toggle("filter-active", selectedTopic !== "All");
  if (difficultyFilter) {
    difficultyFilter.classList.toggle("filter-active", selectedDifficulty !== "All");
  }

  const filtered = practiceQuestions.filter((question) => {
    const subjectMatch = selectedSubject === "All" || question.subject === selectedSubject;
    const topicMatch = selectedTopic === "All" || question.topic === selectedTopic;
    const difficultyMatch =
      selectedDifficulty === "All" || question.difficulty === selectedDifficulty;
    return subjectMatch && topicMatch && difficultyMatch;
  });

  renderQuestionCards(filtered);
};

if (subjectFilter && topicFilter) {
  subjectFilter.addEventListener("change", (event) => {
    updateTopicOptions(event.target.value);
    applyFilters();
  });

  topicFilter.addEventListener("change", () => {
    applyFilters();
  });

  if (difficultyFilter) {
    difficultyFilter.addEventListener("change", () => {
      applyFilters();
    });
  }
}

loadQuestions();
