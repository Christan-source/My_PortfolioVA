import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

export function PortraitImage() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="w-48 sm:w-64 md:w-full max-w-xs aspect-[3/4] rounded-md border border-outline bg-surface-container overflow-hidden flex items-center justify-center">
      {failed ? (
        <div
          className="w-full h-full flex flex-col items-center justify-center gap-2 bg-surface-container text-on-surface-variant p-gutter-lg text-center"
          role="img"
          aria-label={PROFILE.portraitAlt}
        >
          <span className="font-display text-display-lg-mobile text-on-surface tracking-tight">
            CAP
          </span>
          <span className="font-label text-label-sm text-on-surface-variant">
            {PROFILE.name}
          </span>
        </div>
      ) : (
        <img
          src={PROFILE.portraitUrl}
          alt={PROFILE.portraitAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      )}
    </div>
  );
}
