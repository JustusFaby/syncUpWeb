'use client';

import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Image, Smile, Send } from 'lucide-react';

const posts = [
  {
    id: 1,
    author: 'Pan Feng Shui',
    role: 'UI Designer',
    avatar: 'P',
    time: '12 April at 09:28 PM',
    content:
      'Had an amazing interaction with the founder of ABC Company, sharing my experience through this small article',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    likes: 3,
    comments: 25,
    shares: 231,
    saved: 24,
  },
  {
    id: 2,
    author: 'Clara Kim',
    role: 'Product Manager',
    avatar: 'C',
    time: '12 April at 09:28 PM',
    content: 'A Great Way To Generate All The Motivation You Need To Get Fit.',
    likes: 3,
    comments: 25,
    shares: 231,
    saved: 24,
  },
];

const courses = [
  {
    id: 1,
    title: 'Figma: Basics',
    instructor: 'Tyler Hooks',
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=300&fit=crop',
  },
];

const Following = () => (
  <div className="w-80 space-y-4">
    <h3 className="font-bold text-foreground mb-4">SoSmed Stories</h3>
    {[1, 2, 3].map((i) => (
      <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-all cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
            R
          </div>
          <div>
            <p className="font-medium text-foreground text-sm">Rakesh Sharma</p>
            <p className="text-xs text-muted-foreground">Front-end Developer</p>
          </div>
        </div>
        <button className="px-4 py-1 rounded-lg bg-primary text-primary-foreground text-xs hover:opacity-90 transition-all">
          Follow
        </button>
      </div>
    ))}
  </div>
);

export default function CommunityPage() {
  return (
    <div className="flex gap-8 p-8 max-w-7xl mx-auto">
      {/* Left Sidebar - Profile */}
      <div className="w-80 space-y-6">
        {/* Profile Card */}
        <div className="bg-card rounded-lg p-6 border border-border text-center">
          <div className="w-20 h-20 rounded-full bg-primary text-primary-foreground mx-auto flex items-center justify-center text-2xl font-bold mb-4">
            M
          </div>
          <h2 className="text-xl font-bold text-foreground">Minnie Armstrong</h2>
          <p className="text-sm text-muted-foreground">UI / UX Designer</p>

          <div className="my-4 p-4 bg-muted rounded-lg">
            <p className="text-sm text-foreground">75% Completed</p>
            <div className="w-full h-2 bg-border rounded-full mt-2">
              <div className="h-full w-3/4 bg-primary rounded-full" />
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 px-4 py-2 rounded-lg border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all text-sm font-medium">
              View Full Profile
            </button>
            <button className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-all text-sm font-medium">
              Share Profile
            </button>
          </div>

          {/* Analytics Card */}
          <div className="mt-6 p-4 rounded-lg border border-border">
            <p className="text-xs text-muted-foreground font-medium mb-3">Analytics</p>
            <div className="h-24 mb-4 flex items-end justify-between">
              <div className="flex flex-col items-center gap-1">
                <div className="w-2 h-8 bg-primary rounded-sm" />
                <span className="text-xs text-muted-foreground">Aug</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-2 h-16 bg-primary rounded-sm" />
                <span className="text-xs text-muted-foreground">Sep</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-2 h-12 bg-primary rounded-sm" />
                <span className="text-xs text-muted-foreground">Oct</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-2 h-20 bg-primary rounded-sm" />
                <span className="text-xs text-muted-foreground">Nov</span>
              </div>
            </div>
            <button className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all">
              Analytics
            </button>
          </div>
        </div>

        {/* Following */}
        <Following />
      </div>

      {/* Main Content */}
      <div className="flex-1 max-w-2xl space-y-6">
        {/* Create Post */}
        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
              J
            </div>
            <div className="flex-1">
              <input
                type="text"
                placeholder="What's on your mind?"
                className="w-full bg-muted text-foreground placeholder-muted-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button className="p-2 hover:bg-muted rounded-lg transition-all">
              <Send className="w-5 h-5 text-primary" />
            </button>
          </div>
          <div className="flex gap-4 pt-4 border-t border-border">
            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all text-sm">
              <Image className="w-4 h-4" />
              <span>Image</span>
            </button>
            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all text-sm">
              <Smile className="w-4 h-4" />
              <span>Emoji</span>
            </button>
          </div>
        </div>

        {/* Posts */}
        {posts.map((post) => (
          <div key={post.id} className="bg-card rounded-lg border border-border overflow-hidden hover:border-primary transition-all">
            <div className="p-6">
              {/* Post Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {post.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">{post.author}</p>
                    <p className="text-xs text-muted-foreground">{post.time}</p>
                  </div>
                </div>
                <button className="p-1 hover:bg-muted rounded-lg transition-all">
                  <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              {/* Post Content */}
              <p className="text-foreground text-sm mb-4 leading-relaxed">{post.content}</p>

              {/* Post Image */}
              {post.image && (
                <img
                  src={post.image}
                  alt="Post content"
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
              )}

              {/* Post Stats */}
              <div className="flex items-center justify-between text-xs text-muted-foreground py-3 border-t border-b border-border">
                <span>{post.likes} Likes</span>
                <span>{post.comments} Comments</span>
                <span>{post.shares} Shares</span>
                <span>{post.saved} Saved</span>
              </div>

              {/* Post Actions */}
              <div className="flex items-center justify-between pt-4">
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all text-sm flex-1 justify-center py-2 hover:bg-muted rounded-lg">
                  <Heart className="w-4 h-4" />
                  <span>Like</span>
                </button>
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all text-sm flex-1 justify-center py-2 hover:bg-muted rounded-lg">
                  <MessageCircle className="w-4 h-4" />
                  <span>Comment</span>
                </button>
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all text-sm flex-1 justify-center py-2 hover:bg-muted rounded-lg">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all text-sm flex-1 justify-center py-2 hover:bg-muted rounded-lg">
                  <Bookmark className="w-4 h-4" />
                  <span>Save</span>
                </button>
              </div>
            </div>

            {/* Comments */}
            <div className="bg-muted p-4 space-y-3">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs">
                  R
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-foreground">Rakesh Sharma</p>
                  <p className="text-xs text-muted-foreground">12 April at 09:28 PM</p>
                </div>
              </div>
              <p className="text-sm text-foreground ml-11">Great article! Very insightful perspective.</p>
            </div>

            {/* Comment Input */}
            <div className="p-4 border-t border-border flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs">
                J
              </div>
              <input
                type="text"
                placeholder="Write your comment..."
                className="flex-1 bg-muted text-foreground placeholder-muted-foreground rounded-lg px-3 py-2 text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Right Sidebar - Suggestions */}
      <div className="w-80 space-y-6">
        {/* SyncUp Premium */}
        <div className="bg-card rounded-lg p-6 border border-border">
          <h3 className="font-bold text-foreground mb-2">Hire faster with SyncUp!</h3>
          <p className="text-sm text-muted-foreground mb-4">Network without limits and hire like a pro!</p>
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop"
            alt="Premium feature"
            className="w-full h-32 object-cover rounded-lg mb-4"
          />
          <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-bold">
            30% OFF
          </div>
        </div>

        {/* Suggestions */}
        <div>
          <h3 className="font-bold text-foreground mb-4">Suggestions</h3>
          <p className="text-xs text-muted-foreground mb-4">
            Below courses are suggested based on your current skills & curated to help you stay updated with the current market trends.
          </p>

          {courses.map((course) => (
            <div key={course.id} className="mb-4 rounded-lg overflow-hidden border border-border hover:border-primary transition-all cursor-pointer">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-32 object-cover"
              />
              <div className="p-3">
                <h4 className="font-bold text-foreground text-sm">{course.title}</h4>
                <p className="text-xs text-muted-foreground">{course.instructor}</p>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-yellow-500">⭐</span>
                  <span className="text-xs text-muted-foreground">{course.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
