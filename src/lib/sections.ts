export const sections = [
  { id: "hero", label: "Home" },
  { id: "prologue", label: "About" },
  { id: "arts", label: "Selected" },
  { id: "casefiles", label: "Projects" },
  { id: "contact", label: "Contact" },
].map((section, index) => ({
  ...section,
  number: String(index + 1).padStart(2, "0"),
}));
