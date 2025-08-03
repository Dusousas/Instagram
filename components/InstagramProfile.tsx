import React, { useState } from 'react';
import { Grid, Bookmark, User, Settings, MoreHorizontal, Move, X, Heart, MessageCircle, Send, ChevronLeft } from 'lucide-react';
import { profileData, posts as initialPosts } from './profileData.js';
import PostFeedView from './PostFeedView';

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

const InstagramProfile = () => {
  const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('posts');
  const [isDragMode, setIsDragMode] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [selectedPostIndex, setSelectedPostIndex] = useState<number | null>(null);
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();

    if (draggedIndex === null) return;

    const newPosts = [...posts];
    const draggedPost = newPosts[draggedIndex];

    newPosts.splice(draggedIndex, 1);
    newPosts.splice(dropIndex, 0, draggedPost);

    setPosts(newPosts);
    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handlePostClick = (index: number) => {
    if (!isDragMode) {
      setSelectedPostIndex(index);
    }
  };

  const closePostView = () => {
    setSelectedPostIndex(null);
  };

  return (
    <div className='fixed inset-0 BG z-50 flex items-center justify-center p-4'>
       <div className="absolute inset-0 bg-black/90"></div> {/* Overlay */}
      

      <div className="max-w-md w-full bg-white max-h-[800px] z-10 h-full flex flex-col rounded-sm shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-semibold text-black">{profileData.username}</span>
            {profileData.isVerified && (
              <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <Settings className="w-6 h-6" />
            <MoreHorizontal className="w-6 h-6" />
          </div>
        </div>

        {/* Profile Info */}
        <div className="px-4 py-4">
          <div className="flex items-center space-x-4 mb-4">
            <img
              src={profileData.avatar}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
            />

            <div className="flex-1 flex justify-around">
              <div className="text-center">
                <div className="font-bold text-lg text-black">{posts.length}</div>
                <div className="text-black text-sm">publicações</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-lg text-black">{profileData.followers}</div>
                <div className="text-black text-sm">seguidores</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-lg text-black">{profileData.following}</div>
                <div className="text-black text-sm">seguindo</div>
              </div>
            </div>
          </div>

          {/* Name and Bio */}
          <div className="mb-4">
            <div className="font-semibold text-sm mb-1 text-black">{profileData.displayName}</div>
            <div className="text-sm whitespace-pre-line text-black">{profileData.bio}</div>
            <div className="text-sm whitespace-pre-line text-black">{profileData.bio1}</div>
            <div className="text-sm whitespace-pre-line text-black">{profileData.bio2}</div>
            <div className="text-sm whitespace-pre-line text-blue-500 cursor-pointer">{profileData.bio3}</div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <button className="flex-1 bg-gray-100 text-black font-semibold py-1.5 px-4 rounded-md text-sm">
              Editar perfil
            </button>
            <button className="flex-1 bg-gray-100 text-black font-semibold py-1.5 px-4 rounded-md text-sm">
              Compartilhar perfil
            </button>
            <button
              onClick={() => setIsDragMode(!isDragMode)}
              className={`p-1.5 rounded-md ${isDragMode ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}
            >
              <Move className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-gray-200">
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex-1 py-3 flex justify-center ${activeTab === 'posts' ? 'border-t-2 border-black' : ''
              }`}
          >
            <Grid className={`w-6 h-6 ${activeTab === 'posts' ? 'text-black' : 'text-gray-400'}`} />
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`flex-1 py-3 flex justify-center ${activeTab === 'saved' ? 'border-t-2 border-black' : ''
              }`}
          >
            <Bookmark className={`w-6 h-6 ${activeTab === 'saved' ? 'text-black' : 'text-gray-400'}`} />
          </button>
        </div>

        {/* Drag Mode Info */}
        {isDragMode && (
          <div className="bg-blue-50 border-l-4 border-blue-500 p-3 mx-4 mb-4">
            <p className="text-blue-700 text-sm font-medium">
              🔄 Modo de reorganização ativo
            </p>
            <p className="text-blue-600 text-xs mt-1">
              Arraste os posts para reordená-los. Clique no ícone novamente para sair.
            </p>
          </div>
        )}

        {/* Posts Grid */}
        <div className="grid grid-cols-3 gap-1">
          {activeTab === 'posts' && posts.map((post, index) => (
            <div
              key={post.id}
              className={`relative aspect-[3/4] ${isDragMode ? 'cursor-move' : 'cursor-pointer'
                } ${draggedIndex === index ? 'opacity-50 scale-95' : ''
                } transition-all duration-200`}
              draggable={isDragMode}
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
              onClick={() => handlePostClick(index)}
            >
              <img
                src={post.image}
                alt={`Post ${post.id}`}
                className="w-full h-full object-cover"
              />
              {isDragMode && (
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <Move className="w-8 h-8 text-white" />
                </div>
              )}
              {post.isVideo && (
                <div className="absolute top-2 right-2">
                  <div className="w-4 h-4 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
              )}
              {post.isCarousel && (
                <div className="absolute top-2 right-2">
                  <div className="w-4 h-4 bg-black bg-opacity-50 rounded-sm flex items-center justify-center">
                    <div className="w-2 h-1 bg-white"></div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {activeTab === 'saved' && (
            <div className="col-span-3 flex flex-col items-center justify-center py-12">
              <Bookmark className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-light mb-2">Salvar suas publicações favoritas</h3>
              <p className="text-gray-500 text-center px-8">
                Quando você salvar publicações, elas aparecerão aqui.
              </p>
            </div>
          )}
        </div>

        {/* Post Feed View Component */}
        {selectedPostIndex !== null && (
          <PostFeedView
            posts={posts}
            profileData={profileData}
            onClose={closePostView}
          />
        )}

        <div className="h-20"></div>
      </div>
    </div>
  );
};

export default InstagramProfile;