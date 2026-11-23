export const sections = [
  { id: "hero", label: "Home" },
  { id: "prologue", label: "About" },
  { id: "arts", label: "Selected" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
].map((section, index) => ({
  ...section,
  number: String(index + 1).padStart(2, "0"),
}));
