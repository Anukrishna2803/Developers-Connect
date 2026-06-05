import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const BookmarkContext = createContext();

export const useBookmarks = () => useContext(BookmarkContext);

export const BookmarkProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('devconnect_bookmarks');
    if (stored) {
      try {
        setBookmarks(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse bookmarks');
      }
    }
  }, []);

  const toggleBookmark = (developer) => {
    setBookmarks(prev => {
      const exists = prev.find(b => b.id === developer.id);
      let newBookmarks;
      if (exists) {
        newBookmarks = prev.filter(b => b.id !== developer.id);
        toast.success(`Removed ${developer.name} from bookmarks`);
      } else {
        newBookmarks = [...prev, developer];
        toast.success(`Added ${developer.name} to bookmarks`);
      }
      localStorage.setItem('devconnect_bookmarks', JSON.stringify(newBookmarks));
      return newBookmarks;
    });
  };

  const isBookmarked = (id) => {
    return bookmarks.some(b => b.id === id);
  };

  return (
    <BookmarkContext.Provider value={{ bookmarks, toggleBookmark, isBookmarked }}>
      {children}
    </BookmarkContext.Provider>
  );
};
