const team = [
  {
    name: "Educators & Developers",
    role: "Core Team",
    bio: "Grade up was built by a team combining education expertise with modern tech to solve real study challenges.",
    avatar: "G",
  },
  {
    name: "Student Advisors",
    role: "User Research",
    bio: "We work directly with students to understand their needs and ensure every feature serves your success.",
    avatar: "S",
  },
  {
    name: "Education Scientists",
    role: "Learning Research",
    bio: "Our team stays updated with the latest in cognitive science and learning research to optimize your results.",
    avatar: "E",
  },
];

const values = [
  {
    title: "Adaptive Learning",
    description:
      "Our diagnostic tests and progress tracking help personalize your study path so you focus on what matters most.",
  },
  {
    title: "Proven Methods",
    description:
      "We combine spaced repetition, active recall, and practical testing to maximize retention and exam performance.",
  },
  {
    title: "Student-Focused",
    description:
      "Every feature is designed by educators and refined based on real student feedback to ensure Grade up works for you.",
  },
];

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="max-w-2xl mb-20">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-xs font-medium tracking-wide uppercase">
          Our Mission
        </span>
        <h1 className="text-5xl font-bold text-stone-900 tracking-tight leading-tight mb-5">
          Every student deserves
          <br />
          <span className="text-stone-400">to succeed.</span>
        </h1>
        <p className="text-lg text-stone-500 leading-relaxed">
          Grade up was founded on a simple belief: students don't need more
          stress, they need better tools. We’re committed to making exam
          preparation smarter, more efficient, and actually enjoyable.
        </p>
      </div>

      {/* Mission */}
      <section className="grid md:grid-cols-2 gap-10 mb-24 items-center">
        <div>
          <h2 className="text-2xl font-bold text-stone-900 mb-4">
            What We Offer
          </h2>
          <p className="text-stone-500 leading-relaxed mb-4">
            Grade up is the complete exam preparation platform. From your first
            diagnostic test to exam day, we provide adaptive study paths,
            diverse learning formats, detailed progress tracking, and peer
            support—everything proven to boost exam performance.
          </p>
          <p className="text-stone-500 leading-relaxed">
            Whether you prefer flashcards, reading guides, practice quizzes, or
            full mock exams, Grade up learns your style and helps you study
            smarter—not harder.
          </p>
        </div>
        <div className="rounded-2xl bg-stone-50 border border-stone-100 p-8 flex flex-col gap-4">
          {values.map((v) => (
            <div key={v.title} className="flex gap-4">
              <div className="mt-1 w-1.5 h-1.5 rounded-full bg-stone-400 shrink-0" />
              <div>
                <div className="font-semibold text-stone-800 text-sm mb-0.5">
                  {v.title}
                </div>
                <div className="text-stone-500 text-sm leading-relaxed">
                  {v.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section>
        <h2 className="text-2xl font-bold text-stone-900 mb-10">
          Meet the Team
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="p-6 rounded-2xl border border-stone-100 hover:border-stone-200 hover:shadow-sm transition-all"
            >
              {/* Avatar placeholder */}
              <div className="w-12 h-12 rounded-full bg-stone-900 text-white flex items-center justify-center font-semibold text-lg mb-4">
                {member.avatar}
              </div>
              <div className="font-semibold text-stone-900">{member.name}</div>
              <div className="text-sm text-stone-400 mb-3">{member.role}</div>
              <p className="text-sm text-stone-500 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
