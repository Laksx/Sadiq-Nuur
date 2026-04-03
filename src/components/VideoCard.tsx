import { Link } from 'react-router-dom';
import { Play, Clock, Eye, ChevronRight } from 'lucide-react';
import { Video } from '../types';
import { cn } from '../lib/utils';

interface VideoCardProps {
  video: Video;
  className?: string;
}

export default function VideoCard({ video, className }: VideoCardProps) {
  return (
    <Link
      to={`/lessons/${video.id}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl",
        className
      )}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:opacity-0" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg">
            <Play fill="currentColor" size={20} />
          </div>
        </div>
        <div className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">
          {video.duration}
        </div>
        {video.isNew && (
          <div className="absolute left-2 top-2 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
            New
          </div>
        )}
        {video.isPopular && (
          <div className="absolute left-2 top-2 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
            Popular
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-blue-600">
          {video.subject}
          <span className="h-1 w-1 rounded-full bg-slate-300" />
          {video.level}
        </div>
        <h3 className="mt-2 line-clamp-2 font-bold text-slate-900 group-hover:text-blue-600">
          {video.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs text-slate-500">
          {video.description}
        </p>
        
        <div className="mt-auto pt-4 flex items-center justify-between text-[10px] font-medium text-slate-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Eye size={12} />
              {video.views}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {video.publishedAt}
            </span>
          </div>
          <ChevronRight size={14} className="text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-blue-600" />
        </div>
      </div>
    </Link>
  );
}
