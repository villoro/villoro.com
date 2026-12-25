// Importing Chart.js via CDN instead of module specifier
const script = document.createElement("script");
script.src = "https://cdn.jsdelivr.net/npm/chart.js@4.6.2";
script.integrity = "sha384-wFIO1nJgUOP2XDesMi2Xqyej8+jLnzOfBrJbdvz7Pp+UI88xOiL08fKFupi2KqR0";
script.crossOrigin = "anonymous";
script.type = "text/javascript";
script.onload = function () {
  (async function () {
    // Documents in Paperless by year of the document and by type, 2026-12-25
    new Chart("documents-by-year", {
      type: "bar",
      data: {
        labels: ["2008", "2009", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
        datasets: [{ label: "documents", backgroundColor: "#639CF8", data: [6, 39, 74, 93, 99, 97, 106, 104, 103, 95, 72, 133, 99, 94, 93, 105, 118, 134, 133] }],
      },
      options: {
        plugins: { title: { display: true, text: "Documents by year" }, legend: { display: false } },
        scales: { y: { min: 0, title: { display: true, text: "documents" } } },
      },
    });
    new Chart("documents-by-type", {
      type: "bar",
      data: {
        labels: ["Statement", "Bank transaction", "Invoice", "Contract", "Utility bill", "Payslip", "Certificate", "Ticket or booking", "Medical report", "Investment report", "Without type", "Tax return"],
        datasets: [{ label: "documents", backgroundColor: "#639CF8", data: [335, 291, 237, 171, 167, 158, 129, 107, 65, 64, 40, 38] }],
      },
      options: {
        indexAxis: "y",
        aspectRatio: 1.6,
        plugins: { title: { display: true, text: "Documents by type" }, legend: { display: false } },
        scales: { x: { min: 0, title: { display: true, text: "documents" } } },
      },
    });
    // End of the actual plot code
  })();
};
document.head.appendChild(script);
