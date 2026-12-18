import "./style.css";

const app = document.querySelector("#app");
app.innerHTML = `
  <main>
    <h1>Landing Page</h1>
    <p>[dev branch] A dummy Vite app: <code>demo-landing</code></p>
    <dl>
      <dt>Version</dt><dd>${import.meta.env.VITE_APP_VERSION ?? "dev"}</dd>
      <dt>Built</dt><dd>${new Date(__BUILD_TIME__).toUTCString()}</dd>
    </dl>
  </main>
`;
