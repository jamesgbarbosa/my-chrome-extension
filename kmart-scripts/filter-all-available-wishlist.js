const table = document.getElementsByClassName("MuiTable-root")[0]
const rows = table.getElementsByTagName("tr");

for (let row of rows) {
  const cells = row.getElementsByTagName("td");
  for (let cell of cells) {
    if (cell.textContent.includes('Out of Stock Online')
      || cell.textContent.includes('In Store Only')
      // || cell.textContent.includes('Black Bolt')
      // || cell.textContent.includes('White Flare')
      // || cell.textContent.includes('Unova')
    ) {
      row.style.display = "none";
      break; // No need to check other cells in this row
    }
  }
}
