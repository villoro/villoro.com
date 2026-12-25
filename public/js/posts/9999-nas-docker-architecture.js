// Importing Chart.js via CDN instead of module specifier
const script = document.createElement("script");
script.src = "https://cdn.jsdelivr.net/npm/chart.js@4.6.2";
script.integrity = "sha384-wFIO1nJgUOP2XDesMi2Xqyej8+jLnzOfBrJbdvz7Pp+UI88xOiL08fKFupi2KqR0";
script.crossOrigin = "anonymous";
script.type = "text/javascript";
script.onload = function () {
  (async function () {
    // Memory of each container: 12 hours of Beszel, 2026-12-25
    new Chart("memory-by-container", {
      type: "bar",
      data: {
        labels: ["paperless", "lightdash", "prefect-worker", "prefect-server", "postgres", "radarr", "seerr", "sonarr", "bazarr", "prowlarr", "homepage", "plex", "lightdash-s3", "gluetun", "qbittorrent", "beszel", "filebrowser", "beszel-agent", "paperless-broker"],
        datasets: [
          { label: "average", backgroundColor: "#639CF8", data: [502, 493, 354, 219, 204, 200, 185, 155, 154, 147, 119, 113, 85, 69, 69, 30, 17, 14, 4] },
          { label: "maximum", backgroundColor: "#FF764D", data: [584, 506, 588, 228, 354, 372, 201, 192, 225, 159, 130, 284, 106, 82, 290, 33, 20, 14, 6] },
        ],
      },
      options: {
        indexAxis: "y",
        aspectRatio: 1.15,
        plugins: {
          title: { display: true, text: "Memory of each container during 12 hours" },
          tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.x} MB` } },
        },
        scales: { x: { min: 0, title: { display: true, text: "memory [MB]" } } },
      },
    });
    // End of the actual plot code
  })();
};
document.head.appendChild(script);
