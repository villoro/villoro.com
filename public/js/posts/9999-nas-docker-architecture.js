// Importing Chart.js via CDN instead of module specifier
const script = document.createElement("script");
script.src = "https://cdn.jsdelivr.net/npm/chart.js@4.6.2";
script.integrity = "sha384-wFIO1nJgUOP2XDesMi2Xqyej8+jLnzOfBrJbdvz7Pp+UI88xOiL08fKFupi2KqR0";
script.crossOrigin = "anonymous";
script.type = "text/javascript";
script.onload = function () {
  (async function () {
    // Memory of each container: 7 days of Beszel, 2026-12-24 to 2026-12-31, averages of 2 hours
    // [container, minimum, average, maximum]
    const memory = [
      ["lightdash", 483, 502, 545],
      ["paperless", 331, 463, 748],
      ["postgres", 171, 321, 371],
      ["prefect-worker", 176, 316, 403],
      ["prefect-server", 204, 225, 233],
      ["radarr", 177, 218, 401],
      ["bazarr", 54, 204, 242],
      ["seerr", 155, 175, 194],
      ["sonarr", 94, 141, 202],
      ["prowlarr", 40, 141, 172],
      ["plex", 70, 137, 439],
      ["homepage", 64, 100, 130],
      ["lightdash-s3", 60, 88, 110],
      ["qbittorrent", 13, 78, 173],
      ["gluetun", 60, 74, 88],
      ["beszel", 25, 31, 38],
      ["filebrowser", 13, 17, 21],
      ["beszel-agent", 13, 15, 16],
      ["paperless-broker", 4, 5, 6],
    ];
    const names = memory.map(([name]) => name);
    const small = window.innerWidth < 600;
    const isDark = () => document.documentElement.classList.contains("dark");
    const setColors = () => {
      Chart.defaults.color = isDark() ? "#C9CDD6" : "#555555";
      Chart.defaults.borderColor = isDark() ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.1)";
    };
    const draw = () => new Chart("memory-by-container", {
      data: {
        labels: names,
        datasets: [
          { type: "scatter", label: "average", backgroundColor: "#ffc33a", borderColor: isDark() ? "#1C1C1C" : "#14284F", borderWidth: 2, pointRadius: small ? 4 : 6, pointHoverRadius: small ? 5 : 7, data: memory.map(([name, , avg]) => ({ x: avg, y: name })) },
          { type: "bar", label: "minimum to maximum", backgroundColor: "#3a76ff", barPercentage: 0.5, borderRadius: 4, borderSkipped: false, data: memory.map(([, min, , max]) => [min, max]) },
        ],
      },
      options: {
        indexAxis: "y",
        aspectRatio: small ? 0.65 : 1.15,
        interaction: { mode: "index", axis: "y", intersect: false },
        plugins: {
          title: { display: true, text: "Memory of each container during 7 days" },
          legend: { labels: { usePointStyle: true } },
          tooltip: {
            displayColors: false,
            filter: (item, index) => index === 0,
            callbacks: {
              title: ([item]) => names[item.dataIndex],
              label: ({ dataIndex }) => {
                const [, min, avg, max] = memory[dataIndex];
                return [`minimum: ${min} MB`, `average: ${avg} MB`, `maximum: ${max} MB`];
              },
            },
          },
        },
        scales: {
          x: { min: 0, title: { display: true, text: "memory [MB]" } },
          y: { type: "category", labels: names, offset: true, grid: { display: false }, ticks: { autoSkip: false } },
        },
      },
    });
    setColors();
    let chart = draw();
    // The axes only read the colors when the chart is created, so draw it again when the theme changes
    let wasDark = isDark();
    const observer = new MutationObserver(() => {
      if (!chart.canvas?.isConnected) return observer.disconnect(); // the reader went to another page
      if (isDark() === wasDark) return;
      wasDark = isDark();
      chart.destroy();
      setColors();
      chart = draw();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    // End of the actual plot code
  })();
};
document.head.appendChild(script);
