// Shared code for the charts of the posts (public/js/posts/*.js). It loads Chart.js, sets the colors of the
// text and the grid for the light and the dark theme, and draws the charts again when they need it:
//   - when the reader changes the theme (Chart.js only reads the colors when it creates a chart)
//   - when the reader comes back to the post (the browser runs a module only once, so it wouldn't run again)

export const COLORS = {
  blue: "#3a76ff",
  yellow: "#ffc33a",
  pandas: "#FF764D",
};

const THEMES = {
  light: { text: "#555555", grid: "rgba(0, 0, 0, 0.1)" },
  dark: { text: "#C9CDD6", grid: "rgba(255, 255, 255, 0.14)" },
};

// The version is exact and has an integrity hash, so a problem in the CDN can't change old posts
const CHART_JS = "https://cdn.jsdelivr.net/npm/chart.js@4.6.2";
const INTEGRITY = "sha384-wFIO1nJgUOP2XDesMi2Xqyej8+jLnzOfBrJbdvz7Pp+UI88xOiL08fKFupi2KqR0";

const isDark = () => document.documentElement.classList.contains("dark");

let loading;
function loadChartJs() {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = CHART_JS;
    script.integrity = INTEGRITY;
    script.crossOrigin = "anonymous";
    script.onload = () => resolve(window.Chart);
    script.onerror = () => {
      loading = undefined; // so the next visit tries again
      reject(new Error("Chart.js could not be loaded"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/**
 * Draws the charts of a post, and draws them again when the theme or the page changes.
 * @param {string} url `import.meta.url` of the script of the post
 * @param {(theme: { text: string, grid: string }) => void} draw creates the charts with `new Chart(...)`
 */
export function drawCharts(url, draw) {
  const { pathname } = new URL(url);
  let drawnDark;

  const render = async () => {
    const Chart = await loadChartJs();
    // The reader may be in another page, which doesn't have these charts
    if (!document.querySelector(`script[src="${pathname}"]`)) return;
    Object.values(Chart.instances).forEach((chart) => chart.destroy());
    drawnDark = isDark();
    const theme = drawnDark ? THEMES.dark : THEMES.light;
    Chart.defaults.color = theme.text;
    Chart.defaults.borderColor = theme.grid;
    draw(theme);
  };

  render();
  document.addEventListener("astro:after-swap", render);
  new MutationObserver(() => {
    if (drawnDark !== undefined && isDark() !== drawnDark) render();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
}
