function changeContent() {
document.body.innerHTML = "";
document.title = "404 - Page Not Found";

document.body.style.cssText = `
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  margin: 0;
  font-family: system-ui, sans-serif;
  background: linear-gradient(135deg, #1e293b, #0f172a);
  color: #f8fafc;
  text-align: center;
`;

const heading = document.createElement("h1");
heading.textContent = "404";
heading.style.cssText = `
  font-size: 8rem;
  margin: 0;
  color: #38bdf8;
`;

const subHeading = document.createElement("h2");
subHeading.textContent = "Oops! Page not found.";
subHeading.style.cssText = `
  font-size: 2rem;
  margin: 10px 0 20px;
`;

document.body.append(heading, subHeading);

}

// changeContent();

