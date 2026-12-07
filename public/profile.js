// Add only contact details you want visible on the public website.
const profile = {
  email: "rahulgupta9129@gmail.com",
  linkedIn: "https://www.linkedin.com/in/rahul-kumar-gupta-02a161191/",
  github: "https://github.com/rkgupta8858",
  resume: "https://drive.google.com/file/d/1go5v8hy08MwB1pSx0TVA8LiY6k-ufi0T/view?usp=sharing",
};

const contactLinks = document.querySelector("#contact-links");
const links = [
  ["Email me", profile.email && `mailto:${profile.email}`],
  ["LinkedIn", profile.linkedIn],
  ["GitHub", profile.github],
];

for (const [label, url] of links) {
  if (!url) continue;
  const link = document.createElement("a");
  link.className = "button";
  link.textContent = label;
  link.href = url;
  contactLinks.append(link);
}

if (profile.resume) {
  const resumeLink = document.querySelector("#hero-resume");
  resumeLink.href = profile.resume;
  resumeLink.textContent = "Download résumé";
  resumeLink.download = "";
}
