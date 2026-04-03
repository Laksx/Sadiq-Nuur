import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Play, 
  Download, 
  MessageCircle, 
  Share2, 
  ThumbsUp, 
  Clock, 
  Eye, 
  ChevronRight,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';
import { VIDEOS } from '../data/mockData';
import VideoCard from '../components/VideoCard';
import { cn } from '../lib/utils';

export default function VideoDetail() {
  const { id } = useParams();
  const video = VIDEOS.find(v => v.id === id);
  const relatedVideos = VIDEOS.filter(v => v.id !== id && v.subject === video?.subject).slice(0, 3);

  if (!video) {
    return (
      <div className="container mx-auto flex flex-col items-center justify-center py-32 px-4 text-center">
        <h1 className="text-4xl font-black text-slate-900">Video not found</h1>
        <p className="mt-4 text-slate-500">The lesson you're looking for doesn't exist or has been moved.</p>
        <Link to="/lessons" className="mt-8 rounded-full bg-blue-600 px-8 py-3 font-bold text-white">
          Back to Lessons
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 pb-24">
      {/* Video Player Section */}
      <div className="bg-slate-900 pt-8 pb-12">
        <div className="container mx-auto px-4">
          <Link to="/lessons" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white">
            <ArrowLeft size={16} />
            Back to Library
          </Link>
          
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {/* Video Embed */}
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10">
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=0&rel=0`}
                  title={video.title}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Mobile Title */}
              <div className="mt-6 lg:hidden">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-blue-400">
                  {video.subject}
                  <span className="h-1 w-1 rounded-full bg-slate-700" />
                  {video.level}
                </div>
                <h1 className="mt-2 text-2xl font-black text-white">{video.title}</h1>
              </div>
            </div>

            {/* Playlist / Watch Next Sidebar */}
            <div className="hidden lg:block">
              <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur-sm">
                <h3 className="text-lg font-bold text-white">Next Lessons</h3>
                <div className="mt-6 space-y-4">
                  {relatedVideos.length > 0 ? (
                    relatedVideos.map(v => (
                      <Link key={v.id} to={`/lessons/${v.id}`} className="group flex gap-3">
                        <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-lg">
                          <img src={v.thumbnail} alt={v.title} className="h-full w-full object-cover transition-transform group-hover:scale-110" referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
                            <Play size={16} fill="white" className="text-white" />
                          </div>
                        </div>
                        <div className="flex flex-col justify-center">
                          <h4 className="line-clamp-2 text-xs font-bold text-white group-hover:text-blue-400">{v.title}</h4>
                          <span className="mt-1 text-[10px] text-slate-400">{v.duration}</span>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">No more lessons in this series yet.</p>
                  )}
                </div>
                <Link to="/lessons" className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-white/10 py-3 text-sm font-bold text-white hover:bg-white/20">
                  Browse All Lessons
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto mt-12 px-4">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="hidden lg:block">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600">
                {video.subject}
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                {video.level}
              </div>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-900">{video.title}</h1>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-y py-6 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <Eye size={18} className="text-slate-400" />
                {video.views} Views
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-slate-400" />
                Published {video.publishedAt}
              </div>
              <div className="flex items-center gap-2">
                <ThumbsUp size={18} className="text-slate-400" />
                1.2K Likes
              </div>
              <button className="ml-auto flex items-center gap-2 font-bold text-blue-600 hover:text-blue-700">
                <Share2 size={18} />
                Share
              </button>
            </div>

            <div className="mt-10">
              <h3 className="text-xl font-bold text-slate-900">About this lesson</h3>
              <p className="mt-4 leading-relaxed text-slate-600">
                {video.description}
              </p>
              <div className="mt-8 rounded-2xl bg-blue-50 p-6">
                <h4 className="font-bold text-blue-900">Key Learning Outcomes:</h4>
                <ul className="mt-4 space-y-3">
                  {[
                    "Understand the core principles of the topic",
                    "Learn how to apply concepts to exam questions",
                    "Master the common pitfalls and how to avoid them",
                    "Gain confidence in solving complex problems"
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-blue-800">
                      <CheckCircle2 size={18} className="shrink-0 text-blue-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {/* Resources Card */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
              <h3 className="text-lg font-bold text-slate-900">Lesson Resources</h3>
              <p className="mt-2 text-sm text-slate-500">Download the notes and practice questions for this lesson.</p>
              <div className="mt-6 space-y-3">
                <button className="flex w-full items-center justify-between rounded-xl bg-slate-50 p-4 text-sm font-bold text-slate-900 transition-colors hover:bg-blue-50 hover:text-blue-600">
                  <div className="flex items-center gap-3">
                    <Download size={18} />
                    Lesson Notes (PDF)
                  </div>
                  <ChevronRight size={16} />
                </button>
                <button className="flex w-full items-center justify-between rounded-xl bg-slate-50 p-4 text-sm font-bold text-slate-900 transition-colors hover:bg-blue-50 hover:text-blue-600">
                  <div className="flex items-center gap-3">
                    <Download size={18} />
                    Practice Questions
                  </div>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Community CTA */}
            <div className="rounded-2xl bg-emerald-500 p-6 text-white shadow-lg shadow-emerald-100">
              <h3 className="text-lg font-bold">Ask Sadiq a Question</h3>
              <p className="mt-2 text-sm text-emerald-50">Struggling with this topic? Join our WhatsApp group and get help from Sadiq and other students.</p>
              <a href="#" className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-white py-3 font-bold text-emerald-600 transition-transform active:scale-95">
                <MessageCircle size={20} />
                Join WhatsApp Group
              </a>
            </div>
          </div>
        </div>

        {/* Related Videos (Mobile) */}
        <div className="mt-24 lg:hidden">
          <h2 className="text-2xl font-black text-slate-900">Watch Next</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {relatedVideos.map(v => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
