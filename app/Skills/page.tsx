export default function SkillsPage() {
  const skills = [
    { name: "Tailwind", icon: "/images/tailwind.svg" },
    { name: "HTML5", icon: "/images/html.svg" },
    { name: "JavaScript", icon: "/images/js.svg" },
    { name: "Flutter", icon: "/images/flutter.svg" },
    { name: "CSS", icon: "/images/css.svg" },
    { name: "Dart", icon: "/images/dart.svg" },
    { name: "NextJS", icon: "/images/next.svg" },
    { name: "ReactJS", icon: "/images/react.svg" },
  ];

  return (
    <div className="skills-page">
      <h1 className="skills-title">My Skills</h1>
      <div className="skills-slider">
        <div className="skills-track">
          {skills.concat(skills).map((skill, i) => (
            <div className="skill-card" key={i}>
              <img src={skill.icon} alt={skill.name} className="skill-icon" />
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
