// Importing Chart.js via CDN instead of module specifier
const script = document.createElement("script");
script.src = "https://cdn.jsdelivr.net/npm/chart.js@4.6.2";
script.integrity = "sha384-wFIO1nJgUOP2XDesMi2Xqyej8+jLnzOfBrJbdvz7Pp+UI88xOiL08fKFupi2KqR0";
script.crossOrigin = "anonymous";
script.type = "text/javascript";
script.onload = function () {
  (async function () {
    // Merged pull requests per day, from GitHub
    new Chart("prs-per-day", {
      type: "bar",
      data: {
        labels: ["Dec 13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25"],
        datasets: [{ label: "merged PRs", backgroundColor: "#639CF8", data: [5, 0, 0, 0, 0, 19, 32, 17, 11, 17, 7, 25, 9] }],
      },
      options: {
        plugins: {
          title: { display: true, text: "Pull requests merged each day" },
          legend: { display: false },
        },
        scales: { y: { min: 0, title: { display: true, text: "merged PRs" } } },
      },
    });
    // End of the actual plot code
  })();
};
document.head.appendChild(script);
