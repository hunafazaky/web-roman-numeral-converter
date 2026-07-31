import "./style.css";
import { setupRomanConverter } from "./convert.ts";

const appRoot = document.querySelector<HTMLDivElement>("#app");
if (!appRoot) {
  throw new Error("Root element #app not found");
}

setupRomanConverter(appRoot);
