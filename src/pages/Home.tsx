import type { Page } from "../App";

interface HomeProps {
  navigate: (page: Page) => void;
}

const features = [
  {
    icon: "📊",
    title: "Know Where You Stand",
    description:
      "Take a diagnostic test to assess your strengths and weaknesses. Your readiness score tells you exactly how prepared you are, and we highlight the topics that need the most attention.",
  },
  {
    icon: "📖",
    title: "Study Your Way",
    description:
      "Choose from flashcards, study guides, practice quizzes, and mock exams. With audio narration, adjustable text size, highlights, and detailed explanations — study in the format that works best for you.",
  },
  {
    icon: "🎯",
    title: "Track Your Progress",
    description:
      "See detailed stats including readiness scores, topics studied, flashcards reviewed, tests taken, learning hours logged, and performance breakdowns. Pick up right where you left off.",
  },
];

const stats = [
  { value: "50k+", label: "Students Prepared" },
  { value: "1000+", label: "Practice Questions" },
  { value: "4.8★", label: "App Rating" },
];

export default function Home({ navigate }: HomeProps) {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-5 px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-xs font-medium tracking-wide uppercase">
          📚 The smarter way to prepare
        </span>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-stone-900 leading-tight mb-6">
          Prepare for your exams
          <br />
          <span className="text-stone-400">with confidence.</span>
        </h1>
        <p className="max-w-xl mx-auto text-lg text-stone-500 leading-relaxed mb-10">
          Grade up gives you everything you need to study smarter — diagnostic
          tests, flashcards, practice questions, study guides, and real-time
          progress tracking — all in one app.
        </p>
        {/* <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#"
            className="px-6 py-3 rounded-xl bg-stone-900 text-white font-medium hover:bg-stone-700 transition-colors"
          >
            Get Started for Free
          </a>
          <button
            onClick={() => navigate("about")}
            className="px-6 py-3 rounded-xl border border-stone-200 text-stone-700 font-medium hover:border-stone-400 transition-colors"
          >
            Learn More →
          </button>
        </div> */}
      </section>

      {/* Stats */}
      <section className="border-y border-stone-100 py-10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-3 gap-6 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-stone-900">
                {stat.value}
              </div>
              <div className="text-sm text-stone-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-stone-900 mb-3">
            Everything for exam success
          </h2>
          <p className="text-stone-500 max-w-md mx-auto">
            Grade up combines proven study techniques with adaptive learning
            technology to help you ace every exam.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl border border-stone-100 hover:border-stone-200 hover:shadow-sm transition-all"
            >
              <div className="text-2xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-stone-900 mb-2">{f.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="rounded-3xl bg-stone-900 text-white px-10 py-14 text-center">
          <h2 className="text-3xl font-bold mb-3">Ready to ace your exams?</h2>
          <p className="text-stone-400 max-w-sm mx-auto mb-8">
            Start preparing today with Grade up and get personalized study plans
            tailored to your exam needs.
          </p>
          {/* <a
            href="#"
            className="inline-block px-6 py-3 rounded-xl bg-white text-stone-900 font-medium hover:bg-stone-100 transition-colors"
          >
            Download Grade up Free
          </a> */}
        </div>
      </section>
    </div>
  );
}
