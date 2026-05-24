const viewLabels = {
  overview: "综合总览页",
  country: "国家层分析",
  discipline: "学科层分析",
  institution: "机构层分析",
};

document.addEventListener("DOMContentLoaded", () => {
  const navButtons = document.querySelectorAll(".nav-btn");
  const pageViews = document.querySelectorAll("[data-view-panel]");
  const jumpButtons = document.querySelectorAll("[data-go-view]");
  const viewLabel = document.querySelector("#view-label");

  const setView = (viewName) => {
    navButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.view === viewName);
    });

    pageViews.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.viewPanel === viewName);
    });

    if (viewLabel) {
      viewLabel.textContent = viewLabels[viewName] || "页面";
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setView(button.dataset.view);
    });
  });

  jumpButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setView(button.dataset.goView);
    });
  });

  setView("overview");
});
