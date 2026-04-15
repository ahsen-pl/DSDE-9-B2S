console.log("Hello back to school");

// Defining variables to be used later

const viz = document.getElementById("tableauViz");
let workbook;
let vizActiveSheet;
let dashboard;
let listSheets;

// Writing a function to log information about our workbook

function logWorkbookInformation() {
  workbook = viz.workbook;
  console.log(`The workbook is ${workbook.name}`);

  let sheets = workbook.publishedSheetsInfo;
  sheets.forEach((element) => {
    index = element.index;
    console.log(`The sheet with index ${index} is ${element.name}`);
  });

  vizActiveSheet = workbook.activeSheet;
  console.log(`the active sheet is ${vizActiveSheet.name}`);

  listSheets = vizActiveSheet.worksheets;
  listSheets.forEach((dog) => {
    index = dog.index;
    console.log(`The sheet with index ${index} is ${dog.name}`);
  });
}

viz.addEventListener("firstinteractive", logWorkbookInformation);

const onwButton = document.getElementById("onw");
const clearButton = document.getElementById("clear");
const undoButton = document.getElementById("undo");

function onwFunction() {
  console.log(onwButton.value);
  listSheets.forEach((cat) => {
    cat.applyFilterAsync("State", ["Washington", "Oregon"], "replace");
  });
}

function clearFunction() {
  listSheets.forEach((apple) => {
    apple.clearFilterAsync("State");
  });
}

function undoFunction() {
  viz.undoAsync();
}

onwButton.addEventListener("click", onwFunction);
clearButton.addEventListener("click", clearFunction);
undoButton.addEventListener("click", undoFunction);

// logWorkbookInformation();
