import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { VIDEOS, SUBJECTS } from '../data/mockData';
import VideoCard from '../components/VideoCard';
import { cn } from '../lib/utils';

export default function VideoLibrary() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = React.useState('');
  const activeSubject = searchParams.get('subject') || 'All';

  const filteredVideos = VIDEOS.filter(video => {
    const matchesSubject = activeSubject === 'All' || video.subject === activeSubject;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         video.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">
            Lessons <span className="text-blue-600">Hub</span>
          </h1>
          <p className="mt-2 text-slate-500">Browse our complete library of {VIDEOS.length} educational videos.</p>
        </div>

        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search for a topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-12 w-full rounded-xl border-none bg-white px-12 text-slate-900 shadow-sm ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mt-12 flex flex-col gap-6 lg:flex-row">
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 space-y-8">
            <div>
              <h4 className="flex items-center gap-2 font-bold text-slate-900">
                <Filter size={18} />
                Subjects
              </h4>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  onClick={() => setSearchParams({})}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    activeSubject === 'All' ? "bg-blue-50 text-blue-600" : "text-slate-500 hover:bg-slate-100"
                  )}
                >
                  All Subjects
                  <span className="text-xs opacity-50">{VIDEOS.length}</span>
                </button>
                {SUBJECTS.map(subject => (
                  <button
                    key={subject.id}
                    onClick={() => setSearchParams({ subject: subject.name })}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      activeSubject === subject.name ? "bg-blue-50 text-blue-600" : "text-slate-500 hover:bg-slate-100"
                    )}
                  >
                    {subject.name}
                    <span className="text-xs opacity-50">{subject.videoCount}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="flex items-center gap-2 font-bold text-slate-900">
                <SlidersHorizontal size={18} />
                Difficulty
              </h4>
              <div className="mt-4 flex flex-col gap-2">
                {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                  <label key={level} className="flex items-center gap-2 text-sm text-slate-500">
                    <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                    {level}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Filter Horizontal Scroll */}
        <div className="flex gap-2 overflow-x-auto pb-2 lg:hidden">
          <button
            onClick={() => setSearchParams({})}
            className={cn(
              "whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-colors",
              activeSubject === 'All' ? "bg-blue-600 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"
            )}
          >
            All Subjects
          </button>
          {SUBJECTS.map(subject => (
            <button
              key={subject.id}
              onClick={() => setSearchParams({ subject: subject.name })}
              className={cn(
                "whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-colors",
                activeSubject === subject.name ? "bg-blue-600 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"
              )}
            >
              {subject.name}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="flex-1">
          {filteredVideos.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredVideos.map(video => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <Search size={32} />
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900">No lessons found</h3>
              <p className="mt-2 text-slate-500">Try adjusting your search or filters to find what you're looking for.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSearchParams({});
                }}
                className="mt-6 font-bold text-blue-600 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
