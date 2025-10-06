// Activities page behavior (with "at <Cliff Site>" label)
$(document).ready(function () {
  const $table = $("table.activities-table, table"); // works with/without the class

  // Click handler for body cells
  $table.on("click", "tbody td", function () {
    const $cell = $(this);
    const text = $cell.text().trim();
    const colIndex = $cell.index();            // <-- index()
    const isNA = text === "Not Available";

    // ignore first column (Activity name), N/A, or empty
    if (colIndex === 0 || isNA || text === "") return;

    // toggle selected highlight
    $cell.toggleClass("tdhighlight");

    // resolve the cliff site name from header in the same table
    const siteName = $cell.closest("table")
                          .find("thead th")
                          .eq(colIndex)        // <-- eq()
                          .text()
                          .trim();

    // get the main activity (row header, first column)
    const activityName = $cell.closest("tr").find("td:first").text().trim();

    // unique key per selected cell
    const key = `${activityName}—${siteName}—${text}`;

    if ($cell.hasClass("tdhighlight")) {
      // show the display box
      $("#displaySelected").css({ visibility: "visible", "margin-top": "2em" });

      // add line: "<activity cell text> at <Site>"
      const $p = $("<p>")
        .attr("data-id", key)
        .html(`${text} <span class="at-site">at ${siteName}</span>`);
      $("#result").append($p);
    } else {
      // remove the matching line
      $(`#result p[data-id="${key}"]`).remove();
    }

    // hide the box if nothing left
    if ($("#result p").length === 0) {
      $("#displaySelected").css({ visibility: "hidden", "margin-top": "0" });
    }
  });
});
