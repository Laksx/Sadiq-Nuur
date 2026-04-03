import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Play, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  MessageCircle, 
  Search,
  Calculator,
  Atom,
  Beaker,
  Dna,
  BookOpen,
  History as HistoryIcon,
  Star
} from 'lucide-react';
import { VIDEOS, SUBJECTS } from '../data/mockData';
import VideoCard from '../components/VideoCard';

const iconMap: Record<string, any> = {
  Calculator,
  Atom,
  Beaker,
  Dna,
  BookOpen,
  History: HistoryIcon,
};

export default function Home() {
  const featuredVideos = VIDEOS.filter(v => v.isPopular).slice(0, 3);
  const latestVideos = VIDEOS.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pb-20 pt-16 md:pb-32 md:pt-24">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-50 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-indigo-50 blur-3xl" />
        
        <div className="container relative mx-auto px-4">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-600"
            >
              <Star size={16} fill="currentColor" />
              Trusted by 10,000+ Students
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 max-w-4xl text-4xl font-black leading-[1.1] tracking-tight text-slate-900 md:text-6xl lg:text-7xl"
            >
              Master Your Subjects with <span className="text-blue-600">Clear & Simple</span> Lessons.
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 max-w-2xl text-lg text-slate-600 md:text-xl"
            >
              Join Sadiq Nuur's educational platform and transform the way you learn. Complex topics explained simply to help you ace your exams.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                to="/lessons"
                className="flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-2xl active:scale-95"
              >
                Start Learning Now
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/subjects"
                className="flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-slate-900 shadow-sm ring-1 ring-slate-200 transition-all hover:bg-slate-50 active:scale-95"
              >
                Browse Subjects
              </Link>
            </motion.div>

            {/* Quick Search */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-16 w-full max-w-2xl"
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="What do you want to learn today? (e.g. Algebra, Newton's Laws)"
                  className="h-14 w-full rounded-2xl border-none bg-white px-12 text-slate-900 shadow-xl ring-1 ring-slate-100 focus:ring-2 focus:ring-blue-500"
                />
                <button className="absolute right-2 top-2 h-10 rounded-xl bg-slate-900 px-4 font-bold text-white transition-colors hover:bg-slate-800">
                  Search
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-y bg-slate-50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-2 text-slate-400">
              <Users size={24} />
              <span className="font-bold uppercase tracking-widest text-xs">10k+ Active Students</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Play size={24} />
              <span className="font-bold uppercase tracking-widest text-xs">500+ Video Lessons</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <CheckCircle2 size={24} />
              <span className="font-bold uppercase tracking-widest text-xs">Exam-Focused Content</span>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                Explore by <span className="text-blue-600">Subject</span>
              </h2>
              <p className="mt-4 text-slate-500">Choose a subject and start your learning journey today.</p>
            </div>
            <Link to="/subjects" className="hidden items-center gap-1 font-bold text-blue-600 hover:underline md:flex">
              View all subjects <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {SUBJECTS.map((subject) => {
              const Icon = iconMap[subject.icon] || Calculator;
              return (
                <Link
                  key={subject.id}
                  to={`/lessons?subject=${subject.name}`}
                  className="group flex flex-col items-center rounded-3xl bg-white p-8 text-center shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className={cn("flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg transition-transform group-hover:scale-110", subject.color)}>
                    <Icon size={32} />
                  </div>
                  <h3 className="mt-6 font-bold text-slate-900">{subject.name}</h3>
                  <p className="mt-1 text-xs font-medium text-slate-400">{subject.videoCount} Lessons</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Videos */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-black tracking-tight md:text-4xl">
                Most <span className="text-blue-400">Popular</span> Lessons
              </h2>
              <p className="mt-4 text-slate-400">The most watched and highly rated lessons by our students.</p>
            </div>
            <Link to="/lessons" className="hidden items-center gap-1 font-bold text-blue-400 hover:underline md:flex">
              Browse all lessons <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Sadiq Nuur */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-16 md:grid-cols-2 md:items-center">
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-[2rem] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800"
                  alt="Sadiq Nuur Teaching"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-3xl bg-blue-600 p-8 text-white shadow-xl">
                <div className="text-4xl font-black">10+</div>
                <div className="text-sm font-bold uppercase tracking-widest opacity-80">Years Experience</div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                Why Students Learn Better with <span className="text-blue-600">Sadiq Nuur</span>
              </h2>
              <p className="mt-6 text-lg text-slate-600">
                Education shouldn't be complicated. Sadiq's teaching philosophy is built on three core pillars:
              </p>
              
              <div className="mt-10 space-y-8">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900">Radical Clarity</h4>
                    <p className="mt-2 text-slate-500">We break down the most complex concepts into bite-sized, easy-to-understand explanations.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900">Exam-Focused Strategy</h4>
                    <p className="mt-2 text-slate-500">Every lesson is designed with your exams in mind, focusing on what really matters for your grades.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900">Engaging Visuals</h4>
                    <p className="mt-2 text-slate-500">High-quality video production and clear visual aids to keep you focused and help you retain information.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community CTA */}
      <section className="bg-blue-600 py-24 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-black tracking-tight md:text-5xl">
            Don't Study Alone.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100 md:text-xl">
            Join our private WhatsApp and Telegram communities to get daily tips, ask questions, and connect with thousands of other students.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#"
              className="flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-blue-600 shadow-xl transition-all hover:bg-blue-50 active:scale-95"
            >
              <MessageCircle size={20} />
              Join WhatsApp Group
            </a>
            <a
              href="#"
              className="flex items-center justify-center gap-2 rounded-full bg-blue-700 px-8 py-4 font-bold text-white shadow-xl transition-all hover:bg-blue-800 active:scale-95"
            >
              <Users size={20} />
              Join Telegram Channel
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
          <div className="mt-12 space-y-4 text-left">
            {[
              { q: "Are the lessons free?", a: "Yes, all our core video lessons are completely free to watch on the platform." },
              { q: "How often are new videos added?", a: "We add new lessons every Tuesday and Thursday across various subjects." },
              { q: "Can I request a specific topic?", a: "Absolutely! Join our community groups or use the contact form to suggest topics you're struggling with." },
              { q: "Is this suitable for exam revision?", a: "Yes, our content is specifically structured to align with major exam boards and curricula." }
            ].map((item, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                <h4 className="font-bold text-slate-900">{item.q}</h4>
                <p className="mt-2 text-sm text-slate-500">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
