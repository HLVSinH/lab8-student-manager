import "./style.css";
import StudentManager from "./app";

document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("app");
  new StudentManager(root);
});
