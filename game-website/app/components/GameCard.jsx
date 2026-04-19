'use client';

import { useState } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import RatingModal from './RatingModal';
import ScreenshotModal from './ScreenshotModal';

export default function GameCard({ game, user, onUpdate }) {
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [showScreenshotModal, setShowScreenshotModal] = useState(false);
  const [showAllScreenshots, setShowAllScreenshots] = useState(false);
  const supabase = createClientComponentClient();

  const handleDownload = async () => {
    // Track download
    const { error } = await supabase
      .from('games')
      .update({ downloads: game.downloads + 1 })
      .eq('id', game.id);

    if (!error) {
      // Open the GitHub release link
      window.open(game.download_url, '_blank');
      onUpdate();
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < Math.round(rating) ? 'text-yellow-400' : 'text-slate-700'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <>
      <div className="group relative bg-gradient-to-br from-slate-900/90 to-slate-800/90 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 backdrop-blur-sm hover:-translate-y-2">
        {/* Game Icon/Banner */}
        <div className="relative h-48 bg-gradient-to-br from-purple-900/40 to-cyan-900/40 overflow-hidden">
          {game.icon_url ? (
            <img
              src={game.icon_url}
              alt={game.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-20 h-20 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
              </svg>
            </div>
          )}
          <div className="absolute top-3 right-3">
            <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-sm text-purple-300 text-xs font-bold rounded-full border border-purple-500/30 uppercase">
              {game.category}
            </span>
          </div>
        </div>

        {/* Game Info */}
        <div className="p-6">
          <h3 className="text-2xl font-black text-white mb-2 tracking-tight group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all">
            {game.title}
          </h3>
          
          <p className="text-slate-400 text-sm mb-4 line-clamp-2">
            {game.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1">
              {renderStars(game.avgRating)}
            </div>
            <span className="text-sm font-semibold text-slate-300">
              {game.avgRating.toFixed(1)}
            </span>
            <span className="text-xs text-slate-500">
              ({game.totalRatings} {game.totalRatings === 1 ? 'rating' : 'ratings'})
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 mb-4 text-sm">
            <div className="flex items-center gap-1 text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>{game.downloads || 0}</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>{game.screenshots?.length || 0}</span>
            </div>
          </div>

          {/* Screenshots Preview */}
          {game.screenshots && game.screenshots.length > 0 && (
            <div className="mb-4">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {game.screenshots.slice(0, 3).map((screenshot, idx) => (
                  <img
                    key={screenshot.id}
                    src={screenshot.image_url}
                    alt={`Screenshot ${idx + 1}`}
                    className="h-16 w-auto rounded-lg border border-slate-700 hover:border-purple-500 cursor-pointer transition-all hover:scale-105"
                    onClick={() => setShowAllScreenshots(true)}
                  />
                ))}
                {game.screenshots.length > 3 && (
                  <button
                    onClick={() => setShowAllScreenshots(true)}
                    className="h-16 px-4 bg-slate-800 rounded-lg border border-slate-700 hover:border-purple-500 text-slate-400 hover:text-purple-400 text-xs font-bold transition-all"
                  >
                    +{game.screenshots.length - 3}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={handleDownload}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              DOWNLOAD
            </button>
          </div>

          {user && (
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => setShowRatingModal(true)}
                className="flex-1 px-4 py-2 bg-slate-800 text-slate-300 font-semibold rounded-xl border border-slate-700 hover:border-yellow-500 hover:text-yellow-400 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Rate
              </button>
              <button
                onClick={() => setShowScreenshotModal(true)}
                className="flex-1 px-4 py-2 bg-slate-800 text-slate-300 font-semibold rounded-xl border border-slate-700 hover:border-purple-500 hover:text-purple-400 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Share
              </button>
            </div>
          )}
        </div>
      </div>

      {showRatingModal && (
        <RatingModal
          game={game}
          onClose={() => setShowRatingModal(false)}
          onSuccess={() => {
            setShowRatingModal(false);
            onUpdate();
          }}
        />
      )}

      {showScreenshotModal && (
        <ScreenshotModal
          gameId={game.id}
          onClose={() => setShowScreenshotModal(false)}
          onSuccess={() => {
            setShowScreenshotModal(false);
            onUpdate();
          }}
        />
      )}

      {showAllScreenshots && game.screenshots && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setShowAllScreenshots(false)}>
          <div className="max-w-6xl w-full max-h-[90vh] overflow-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {game.screenshots.map((screenshot, idx) => (
                <img
                  key={screenshot.id}
                  src={screenshot.image_url}
                  alt={`Screenshot ${idx + 1}`}
                  className="w-full rounded-lg"
                  onClick={(e) => e.stopPropagation()}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
