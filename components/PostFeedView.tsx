import React, { useState } from 'react';
import { MoreHorizontal, Heart, MessageCircle, Send, Bookmark, ChevronLeft } from 'lucide-react';

export interface Post {
  id: string;
  image: string;
  caption: string;
  isVideo?: boolean;
  isCarousel?: boolean;
}

export interface ProfileData {
  username: string;
  displayName: string;
  bio: string;
  bio1: string;
  bio2: string;
  bio3: string;
  avatar: string;
  followers: string;
  following: string;
  isVerified: boolean;
  location: string;
}

interface PostFeedViewProps {
  posts: Post[];
  profileData: ProfileData;
  onClose: () => void;
}

const PostFeedView: React.FC<PostFeedViewProps> = ({ posts, profileData, onClose }) => {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [savedPosts, setSavedPosts] = useState<Set<string>>(new Set());

  const toggleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const toggleSave = (postId: string) => {
    setSavedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  return (
    <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white max-h-[800px] h-full flex flex-col rounded-sm shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <button onClick={onClose}>
            <ChevronLeft className="w-6 h-6 text-black cursor-pointer" />
          </button>
          <div className="flex flex-col items-center">
            <span className="font-semibold text-black">Posts</span>
            <span className="text-xs text-black">{profileData.username}</span>
          </div>
          <div></div>
        </div>

        {/* Posts Feed */}
        <div className="flex-1 overflow-y-auto">
          {posts.map((post, index) => (
            <div key={post.id} className="bg-white border-b border-gray-100">
              {/* Post Header */}
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center space-x-3">
                  <img
                    src={profileData.avatar}
                    alt={profileData.username}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm text-black">{profileData.username}</span>
                    <span className="text-xs text-gray-500">{profileData.location}</span>
                  </div>
                </div>
                <MoreHorizontal className="w-5 h-5" />
              </div>

              {/* Post Image */}
              <div className="w-full">
                <img
                  src={post.image}
                  alt={`Post ${post.id}`}
                  className="w-[433px] h-[433px] object-cover"
                />
              </div>

              {/* Post Actions and Content */}
              <div className="px-4 py-3 text-black">
                {/* Action Buttons */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-4">
                    <button onClick={() => toggleLike(post.id)}>
                      <Heart 
                        className={`w-6 h-6 ${likedPosts.has(post.id) ? 'fill-red-500 text-red-500' : ''}`}
                      />
                    </button>
                    <MessageCircle className="w-6 h-6" />
                    <Send className="w-6 h-6" />
                  </div>
                  <button onClick={() => toggleSave(post.id)}>
                    <Bookmark 
                      className={`w-6 h-6 ${savedPosts.has(post.id) ? 'fill-black' : ''}`}
                    />
                  </button>
                </div>

                {/* Likes Count */}
                <div className="font-semibold text-sm mb-1">
                  {Math.floor(Math.random() * 1000) + (likedPosts.has(post.id) ? 1 : 0)} curtidas
                </div>

                {/* Caption */}
                <div className="text-sm">
                  <span className="font-semibold mr-2">{profileData.username}</span>
                  <span>{post.caption}</span>
                </div>

                {/* Comments Link */}
                <div className="text-sm text-gray-500 mt-1">
                  Ver todos os {Math.floor(Math.random() * 50)} comentários
                </div>

                {/* Post Time */}
                <div className="text-xs text-gray-500 mt-1">
                  {Math.floor(Math.random() * 24)}h
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostFeedView;