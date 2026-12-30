// Importing Chart.js via CDN instead of module specifier
const script = document.createElement("script");
script.src = "https://cdn.jsdelivr.net/npm/chart.js@4.6.2";
script.integrity = "sha384-wFIO1nJgUOP2XDesMi2Xqyej8+jLnzOfBrJbdvz7Pp+UI88xOiL08fKFupi2KqR0";
script.crossOrigin = "anonymous";
script.type = "text/javascript";
script.onload = function () {
  (async function () {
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
  })();
};
document.head.appendChild(script);
