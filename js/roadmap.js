/* =====================================================
   TrackMyTrader
   roadmap.js
   Part 1 (Roadmap Page)
   ===================================================== */

document.addEventListener("DOMContentLoaded", initializeRoadmap);

const CHECKBOX_SELECTOR = ".roadmap-stage .lesson-checkbox";

let overallProgressEl;
let completedLessonsEl;
let roadmapTradepointsEl;
let completionPercentageEl;

/* =====================================================
   Initialize
   ===================================================== */

function initializeRoadmap() {

  overallProgressEl =
    document.getElementById("overallRoadmapProgress");

  completedLessonsEl =
    document.getElementById("lessonCompleted");

  roadmapTradepointsEl =
    document.getElementById("roadmapTradepoints");

  completionPercentageEl =
    document.getElementById("completionPercentage");

  hydrateChecklistFromRoadmap();

  initializeLessonChecklistHandlers();

  refreshRoadmapUI();

}

function hydrateChecklistFromRoadmap() {

  const checkboxes = Array.from(
    document.querySelectorAll(CHECKBOX_SELECTOR)
  );

  const allLessons = [];

  if (!window.roadmapData)
    return;

  window.roadmapData.forEach(module => {
    module.lessons.forEach(lesson => {
      allLessons.push(lesson);
    });
  });

  checkboxes.forEach((cb, i) => {

    const lesson = allLessons[i];

    if (!lesson)
      return;

    cb.checked = !!lesson.completed;

    cb.dataset.lessonId = lesson.id;

    cb.closest("label")?.classList?.toggle(
      "completed",
      lesson.completed
    );

  });

}

function initializeLessonChecklistHandlers() {

  const checkboxes = Array.from(
    document.querySelectorAll(CHECKBOX_SELECTOR)
  );

  checkboxes.forEach(cb => {

    cb.addEventListener("change", () => {

      const lessonId = cb.dataset.lessonId;

      if (!lessonId)
        return;

      if (cb.checked) {
        window.completeLesson?.(lessonId);

        refreshRoadmapUI();

        if (typeof window.showToast === "function") {
          const lesson = window.getLessonById?.(lessonId);
          window.showToast(
            lesson ? `Lesson Completed` : `Lesson Completed`,
            "",
            "success"
          );
        }
      } else {
        cb.checked = true;
      }

    });

  });

}

function refreshRoadmapUI() {

  if (typeof window.getProgressPercentage !== "function")
    return;

  const progress = window.getProgressPercentage();

  if (overallProgressEl)
    overallProgressEl.style.width = progress + "%";

  if (completedLessonsEl)
    completedLessonsEl.textContent = window.getCompletedLessons();

  if (roadmapTradepointsEl)
    roadmapTradepointsEl.textContent = window.getTradePoints() + " TP";

  if (completionPercentageEl)
    completionPercentageEl.textContent = progress + "%";

  updateStageProgressBars();

}

function updateStageProgressBars() {

  const stageSections = Array.from(
    document.querySelectorAll(".roadmap-stage")
  );

  if (!stageSections.length)
    return;

  stageSections.forEach((stage, stageIdx) => {

    const stageFill = stage.querySelector(
      ".progress-fill"
    );

    const stageLessons = window.roadmapData?.[stageIdx]?.lessons;

    if (!stageLessons || !stageFill)
      return;

    const done = stageLessons.filter(l => l.completed).length;
    const percent = Math.round((done / stageLessons.length) * 100);
    stageFill.style.width = percent + "%";

    const checkboxes = Array.from(stage.querySelectorAll(".lesson-checkbox"));
    checkboxes.forEach((cb, i) => {
      const lesson = stageLessons[i];
      if (!lesson) return;
      cb.checked = !!lesson.completed;
      cb.closest("label")?.classList?.toggle(
        "completed",
        lesson.completed
      );
    });

  });

}
