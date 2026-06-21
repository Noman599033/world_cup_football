import React, { useState, useEffect } from 'react';
import { DEFAULT_PLAYER_SILHOUETTE } from '../utils/playerData';

export const WikipediaImage = ({ name, fallbackClass }: { name: string, fallbackClass?: string }) => {
  const [imgUrl, setImgUrl] = useState<string>('');
  
  useEffect(() => {
    fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=thumbnail&titles=${encodeURIComponent(name)}&pithumbsize=300&origin=*`)
      .then(res => res.json())
      .then(data => {
        const pages = data.query?.pages;
        if (pages) {
          const pageId = Object.keys(pages)[0];
          if (pageId !== '-1' && pages[pageId].thumbnail) {
            setImgUrl(pages[pageId].thumbnail.source);
            return;
          }
        }
        setImgUrl(DEFAULT_PLAYER_SILHOUETTE);
      })
      .catch(() => setImgUrl(DEFAULT_PLAYER_SILHOUETTE));
  }, [name]);

  if (!imgUrl) return <div className={`animate-pulse bg-slate-200 w-full h-full ${fallbackClass}`}></div>;
  
  return <img src={imgUrl} alt={name} className="w-full h-full object-cover bg-white" />;
};
