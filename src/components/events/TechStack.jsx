
const techGroups = [
    {
        number: "01",
        label: "PRIMARY STACK",
        title: "Core Full Stack Developer",
        description:
            "Technologies I use to build responsive, interactive and modern web experiences.",
        skills: [
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
             "JavaScript",
            "Tailwind CSS",
            "HTML",
            "CSS",
        ],
        featured: [ "React.js","Node.js","Express.js","MongoDB"],
    },
    {
        number: "02",
        label: "APPLICATION ARCHITECTURE",
        title: "State & Data Integration",
        skills: ["Redux Toolkit", "REST APIs", "Context API"],
        featured: [],
    },
    {
        number: "03",
        label: "WORKFLOW & INTERFACE",
        title: "Development Tools",
        skills: ["Git", "GitHub", "VS Code"],
        featured: [],
    },
];

const additionalSkills = [
    "Python",
    "Sql"
];

function TechStack() {
    return (
        <section className="tech-section" id="expertise">
            <div className="tech-heading">
                <span>WHAT I WORK WITH</span>
                <h2>
                    Tools of <em>my trade.</em>
                </h2>
                <p>
                    My technical toolkit for building digital
                    experiences, from frontend interfaces to
                    application architecture.
                </p>
            </div>

            <div className="tech-grid">
                {techGroups.map((group) => (
                    <article className="tech-card" key={group.number}>
                        <span className="tech-label">
                            {group.number} / {group.label}
                        </span>

                        <h3>{group.title}</h3>

                        {group.description && (
                            <p>{group.description}</p>
                        )}

                        <div className="skill-list">
                            {group.skills.map((skill) => (
                                <span
                                    key={skill}
                                    className={`skill-pill ${group.featured.includes(skill)
                                            ? "featured"
                                            : ""
                                        }`}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </article>
                ))}

                <article className="tech-card additional-card">
                    <span className="tech-label">
                        04 / SECONDARY · EXPANDING
                    </span>

                    <h3>Additional Knowledge</h3>

                    <p>
                        Backend foundations and technologies
                        I'm currently exploring and learning.
                    </p>

                    <div className="skill-list">
                        {additionalSkills.map((skill) => (
                            <span className="skill-pill" key={skill}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </article>
            </div>
        </section>
    );
}

export default TechStack;
