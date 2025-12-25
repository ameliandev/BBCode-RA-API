(function () {
  ("use strict");

  const RAAPI_URL = "https://retroachievements.org/";
  const RAAPI_USERPROGRESS_ENDPOINT = "API_GetGameInfoAndUserProgress.php";
  const RAAPI_APIKEY = "";

  // Inline CSS styles
  var css = `
    .raapi-container {
      width: 100%;
      margin: 1rem 0;
      display: flex;
      gap: 0.25rem;
      flex-wrap: wrap;
    }
    .raapi-column {
      display: flex;
      flex-direction: column;
      border: 1px solid #ccc;
      border-radius: 4px;
      overflow: hidden;
      flex: 0 1 calc(33.333% - 0.75rem);
    }
    .raapi-header {
      background: #f5f5f5;
      padding: 0.75rem;
      text-align: center;
      border-bottom: 1px solid #ccc;
      font-weight: 600;
    }
    .raapi-body {
      padding: 0.5rem;
      flex: 1;
    }
    .raapi-body ul {
      margin: 0;
      padding-left: 1.2rem;
      list-style: none;
    }
    .raapi-body li {
      padding: 0.25rem 0;
    }
    .raapi-user {
      font-weight: bold;
      text-decoration: none;
      color: #0073e6;
    }
    .raapi-user:hover {
      text-decoration: underline;
    }

    @media (max-width: 600px) {
      .raapi-container {
        flex-direction: column;
        gap: 1rem;
      }
      .raapi-column {
        flex: 0 1 100%;
      }
    }
  `;
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  /**
   * Initialize RAAPI content.
   * @returns
   */
  function init() {
    var els = document.querySelectorAll(".ra-api-content");
    if (!els || !els.length) return;

    Array.prototype.forEach.call(els, function (root) {
      var id = root.getAttribute("data-id") || "";
      var usersAttr = root.getAttribute("data-users") || "";
      var users = (usersAttr || "")
        .trim()
        .split(/\s+/) // split by whitespace
        .filter(function (s) {
          return s.length > 0;
        });

      if (!id || users.length === 0) {
        console.error("RAAPI: missing data-id and data-users.", {
          id,
          usersAttr,
        });
        return;
      }

      var containerId = "raapi-" + id;
      var container = document.getElementById(containerId) || root;

      users.forEach(function (user) {
        fetchUserAchievements(container, id, user);
      });
    });
  }

  /**
   * Fetch user achievements from RAAPI.
   * @param {Element} container The container element to render the achievements into.
   * @param {number} gameId The game ID.
   * @param {string} user The username.
   */
  function fetchUserAchievements(container, gameId, user) {
    const params = `?g=${encodeURI(gameId)}&u=${encodeURI(user)}&y=${encodeURI(
      RAAPI_APIKEY
    )}`;

    const url = `${RAAPI_URL}API/${RAAPI_USERPROGRESS_ENDPOINT}${params}`;

    fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        var list = extractEarnedTitles(data);
        renderUserList(container, user, list);
      })
      .catch(function (err) {
        console.error("RAAPI error:", err);
        renderUserError(container, user);
      });
  }

  /**
   * Extract earned titles from RAAPI payload.
   * @param {object} payload The RAAPI response payload.
   * @returns {Array} List of earned titles.
   */
  function extractEarnedTitles(payload) {
    if (!payload || !payload.Achievements) return [];
    var titles = [];
    Object.keys(payload.Achievements).forEach(function (key) {
      var ach = payload.Achievements[key];
      titles.push({ title: String(ach.Title), date: ach.DateEarned || null });
    });
    return titles;
  }

  /**
   * Render user achievement list.
   * @param {Element} container The container element.
   * @param {string} user The username.
   * @param {Array<object>} titles List of earned titles.
   */
  function renderUserList(container, user, titles) {
    var flexContainer = container.querySelector(".raapi-container");
    if (!flexContainer) {
      flexContainer = document.createElement("div");
      flexContainer.className = "raapi-container";
      container.appendChild(flexContainer);
    }

    var column = document.createElement("div");
    column.className = "raapi-column";

    var header = document.createElement("div");
    header.className = "raapi-header";
    header.innerHTML = `<a class='raapi-user' href="${RAAPI_URL}/user/${encodeURI(
      user
    )}" target="_blank" rel="noopener noreferrer">${escapeHtml(user)}</a>`;
    column.appendChild(header);

    var body = document.createElement("div");
    body.className = "raapi-body";
    if (titles.length === 0) {
      body.innerHTML = "<em>(Without achievements)</em>";
    } else {
      var listHtml = "<ul>";
      titles.forEach(function (t) {
        if (!t.date) {
          return;
        }
        listHtml += "<li>✅ " + escapeHtml(t.title) + "</li>";
      });
      listHtml += "</ul>";
      body.innerHTML = listHtml;
    }
    column.appendChild(body);
    flexContainer.appendChild(column);
  }

  /**
   * Render user error state.
   * @param {Element} container The container element.
   * @param {string} user The username.
   */
  function renderUserError(container, user) {
    renderUserList(container, user, []);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (m) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[m];
    });
  }

  function encodeURI(uri) {
    return encodeURIComponent(uri);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
