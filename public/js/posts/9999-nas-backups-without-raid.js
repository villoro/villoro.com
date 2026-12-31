import { drawCharts } from "/js/charts.js";

drawCharts(import.meta.url, () => {
  // restic snapshots: size of the data and what was sent, in MB
  new Chart("restic-snapshots", {
    type: "bar",
    data: {
      labels: ["Dec 19", "20", "21", "22", "23", "24", "25"],
      datasets: [
        { label: "size of the snapshot", backgroundColor: "#639CF8", data: [255, 317, 347, 4870, 4920, 6130, 6880] },
        { label: "sent that day", backgroundColor: "#FF764D", data: [86, 56, 20, 4357, 25, 605, 400] },
      ],
    },
    options: {
      plugins: {
        title: { display: true, text: "Each snapshot is complete, but only the new parts are sent" },
        tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y} MB` } },
      },
      scales: { y: { min: 0, title: { display: true, text: "size [MB]" } } },
    },
  });
  // End of the actual plot code
});
