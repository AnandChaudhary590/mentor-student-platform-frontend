
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Mentor<span className="text-blue-500">Connect</span>
        </Link>

        <div className="hidden gap-8 text-sm text-slate-300 md:flex">
          <a href="#features" className="hover:text-blue-400">Features</a>
          <a href="#how-it-works" className="hover:text-blue-400">How It Works</a>
          <a href="#about" className="hover:text-blue-400">About</a>
        </div>

        <div className="flex gap-3">
          <Link
            href="/login"
            className="rounded-lg border border-slate-600 px-4 py-2 text-sm hover:bg-slate-800"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-700"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <div className="mb-6 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            Learn. Connect. Grow.
          </div>

          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Learn Better With
            <span className="text-blue-500"> Expert Mentors</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            Connect with experienced mentors, collaborate on code in real time,
            attend live sessions and accelerate your learning journey.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/register?role=STUDENT"
              className="rounded-xl bg-blue-600 px-7 py-3.5 font-semibold hover:bg-blue-700"
            >
              Join as Student →
            </Link>

            <Link
              href="/register?role=MENTOR"
              className="rounded-xl border border-slate-600 px-7 py-3.5 font-semibold hover:bg-slate-800"
            >
              Become a Mentor
            </Link>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            One platform. Better learning. Real collaboration.
          </p>
        </div>

        {/* Hero Card */}
        <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Live Learning Session</h2>
            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
              ● Live
            </span>
          </div>

          <div className="rounded-2xl bg-slate-800 p-6">
            <div className="mb-5 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold">
                M
              </div>
              <div>
                <h3 className="font-semibold">Expert Mentor</h3>
                <p className="text-sm text-slate-400">Software Developer</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-950 p-4 font-mono text-sm leading-7">
              <p className="text-purple-400">function <span className="text-blue-400">learn</span>() {"{"}</p>
              <p className="pl-5 text-slate-300">return <span className="text-green-400">"Keep Growing!"</span>;</p>
              <p className="text-purple-400">{"}"}</p>
              <p className="mt-3 text-slate-500">// Build your future with guidance</p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-800 p-4 text-center">
                <p className="text-2xl font-bold text-blue-400">01</p>
                <p className="mt-1 text-xs text-slate-400">Mentor Session</p>
              </div>
              <div className="rounded-xl bg-slate-800 p-4 text-center">
                <p className="text-2xl font-bold text-green-400">Live</p>
                <p className="mt-1 text-xs text-slate-400">Code Collaboration</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-slate-900 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Everything You Need to Learn
            </h2>
            <p className="mt-4 text-slate-400">
              Powerful tools for better mentor-student collaboration.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: "💻",
                title: "Live Code Editor",
                description: "Write and collaborate on code with your mentor in real time."
              },
              {
                icon: "🎥",
                title: "Video Sessions",
                description: "Connect face-to-face through live video mentoring sessions."
              },
              {
                icon: "💬",
                title: "Real-Time Chat",
                description: "Discuss doubts, share ideas and communicate instantly."
              },
              {
                icon: "📅",
                title: "Session Management",
                description: "Schedule and manage your mentoring sessions easily."
              },
              {
                icon: "👨‍🏫",
                title: "Expert Mentors",
                description: "Learn from experienced mentors and improve your skills."
              },
              {
                icon: "🚀",
                title: "Learn and Grow",
                description: "Stay focused on your goals and track your learning journey."
              }
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-700 bg-slate-950 p-7 transition hover:-translate-y-1 hover:border-blue-500"
              >
                <div className="text-3xl">{feature.icon}</div>
                <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">How It Works</h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div>
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold">1</div>
              <h3 className="mt-5 text-xl font-semibold">Create Account</h3>
              <p className="mt-3 text-slate-400">Register as a mentor or student.</p>
            </div>

            <div>
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold">2</div>
              <h3 className="mt-5 text-xl font-semibold">Connect & Schedule</h3>
              <p className="mt-3 text-slate-400">Connect with mentors and schedule sessions.</p>
            </div>

            <div>
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold">3</div>
              <h3 className="mt-5 text-xl font-semibold">Learn Together</h3>
              <p className="mt-3 text-slate-400">Collaborate, code and grow your skills.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-blue-600 py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="mt-4 text-blue-100">
            Join MentorConnect and make learning more collaborative.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-blue-700 hover:bg-slate-100"
          >
            Create Your Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        © 2026 MentorConnect. All rights reserved.
      </footer>
    </main>
  );
}
