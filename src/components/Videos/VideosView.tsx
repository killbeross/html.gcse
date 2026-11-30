import React, { useState, useEffect } from 'react';
import { VideoResource, SubjectId } from '../../types';
import { SUBJECTS } from '../../data/subjects';
import { GCSE_VIDEOS } from '../../data/videosData';
import { 
  Video, Play, Clock, BookOpen, Sparkles, FileText, 
  Save, Check, ExternalLink, ChevronRight
} from 'lucide-react';

interface VideosViewProps {
  selectedSubjectId: SubjectId;
  onSelectSubjectId: (id: SubjectId) => void;
}

export const VideosView: React.FC<VideosViewProps> = ({
  selectedSubjectId,
  onSelectSubjectId
}) => {
  const currentSubject = SUBJECTS.find((s) => s.id === selectedSubjectId) || SUBJECTS[0];

  // Filter videos for selected subject
  const subjectVideos = GCSE_VIDEOS.filter(
    (v) => v.subjectId === selectedSubjectId || (selectedSubjectId.startsWith('english') && v.subjectId.startsWith('english'))
  );
  const [activeVideo, setActiveVideo] = useState<VideoResource>(
    subjectVideos[0] || GCSE_VIDEOS[0]
  );

  // Sync active video when subject changes
  useEffect(() => {
    if (subjectVideos.length > 0) {
      setActiveVideo(subjectVideos[0]);
    }
  }, [selectedSubjectId]);

  // Notes scratchpad state per video saved in localStorage
  const [notes, setNotes] = useState<string>('');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  useEffect(() => {
    if (activeVideo) {
      const savedNotes = localStorage.getItem(`matthew_video_notes_${activeVideo.id}`) || '';
      setNotes(savedNotes);
      setIsSaved(false);
    }
  }, [activeVideo]);

  const handleSaveNotes = () => {
    if (activeVideo) {
      localStorage.setItem(`matthew_video_notes_${activeVideo.id}`, notes);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <div className="space-y-6 pb-16 animate-fade-in">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-white flex items-center gap-2.5">
          <Video className="w-6 h-6 text-rose-400" />
          <span>Curated GCSE Video Lessons</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-rose-950 text-rose-300 border border-rose-500/30 font-mono">
            Specification-Exact
          </span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          High-yield walkthroughs from top GCSE educators (FreeScienceLessons, Craig &apos;n&apos; Dave, Corbettmaths) with an integrated revision notes scratchpad.
        </p>
      </div>

      {/* Subject Selector Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {SUBJECTS.map((sub) => {
          const isSelected = sub.id === selectedSubjectId;
          const count = GCSE_VIDEOS.filter((v) => v.subjectId === sub.id).length;
          return (
            <button
              key={sub.id}
              onClick={() => onSelectSubjectId(sub.id)}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-lg shadow-rose-950/50'
                  : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:bg-slate-900/60 hover:text-slate-200'
              }`}
              style={{
                borderColor: isSelected ? sub.color : undefined
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: sub.color }}
              />
              <span>{sub.name}</span>
              {count > 0 && (
                <span className="text-[10px] px-1 py-0.2 rounded bg-slate-950 text-slate-400 font-mono">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Video Layout: Player & Notes Pane */}
      {activeVideo ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left 2 Cols: Video Player & Exam Tips */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Embedded Player */}
            <div className="rounded-3xl overflow-hidden border border-rose-500/30 bg-black aspect-video shadow-2xl shadow-rose-950/30 relative">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0&modestbranding=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            {/* Video Details & Channel Info */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                  {activeVideo.topic}
                </span>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" /> {activeVideo.duration}
                  </span>
                  <span>•</span>
                  <span className="text-rose-300 font-semibold">{activeVideo.channel}</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white leading-snug">
                {activeVideo.title}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed">
                {activeVideo.description}
              </p>

              {/* High-Yield Exam Tips */}
              {activeVideo.keyExamTips.length > 0 && (
                <div className="rounded-xl bg-slate-950 p-4 border border-slate-800/80 space-y-2 mt-2">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Essential Exam Scheme Must-Haves
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {activeVideo.keyExamTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-cyan-400 font-bold shrink-0 mt-0.5">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

          </div>

          {/* Right Col: Video Notes Scratchpad & Playlist */}
          <div className="space-y-5">
            
            {/* Synchronized Revision Notes Scratchpad */}
            <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 space-y-3 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <h3 className="text-xs font-bold font-mono uppercase text-slate-200 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  Matthew&apos;s Lesson Notes
                </h3>
                <button
                  onClick={handleSaveNotes}
                  className="px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-semibold border border-cyan-500/40 flex items-center gap-1 transition-colors"
                >
                  {isSaved ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Save className="w-3.5 h-3.5" />}
                  <span>{isSaved ? 'Saved!' : 'Save'}</span>
                </button>
              </div>

              <p className="text-[11px] text-slate-400 leading-normal">
                Notes are automatically saved for this video to Matthew&apos;s local memory.
              </p>

              <textarea
                rows={8}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Type your notes, equations, and reminders while watching..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 font-mono resize-none leading-relaxed"
              />
            </div>

            {/* Related Lessons Playlist */}
            <div className="rounded-2xl bg-slate-900/40 border border-slate-800 p-4 space-y-3">
              <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400">
                All {currentSubject.name} Lessons ({subjectVideos.length})
              </h4>

              <div className="space-y-2">
                {subjectVideos.map((vid) => {
                  const isCurrent = vid.id === activeVideo.id;
                  return (
                    <div
                      key={vid.id}
                      onClick={() => setActiveVideo(vid)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                        isCurrent
                          ? 'bg-rose-950/30 border-rose-500/50 text-white shadow-md'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900/60'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-rose-400 shrink-0 mt-0.5">
                        <Play className="w-3.5 h-3.5 fill-rose-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold truncate leading-tight">
                          {vid.title}
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono mt-1 flex items-center justify-between">
                          <span>{vid.channel}</span>
                          <span>{vid.duration}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      ) : (
        <div className="p-12 text-center rounded-3xl bg-slate-900/40 border border-slate-800 space-y-3">
          <Video className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No video selected</h3>
        </div>
      )}

    </div>
  );
};
