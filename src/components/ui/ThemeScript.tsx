/*
  Runs before the first paint, so the page never renders in the wrong theme and
  then snaps. Use daylight until a theme is chosen.

  Deliberately inline and dependency-free -- anything that waits for React has
  already lost the race it exists to win.
*/
const SCRIPT = `try{var t=localStorage.getItem("duelistt-theme");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
