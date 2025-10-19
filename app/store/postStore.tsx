// store/postStore.ts
import { create } from "zustand";

export interface Post {
  id: number;
  text: string;
  image?: string;
  likes: number;
  liked: boolean; 
  user: { name: string; avatar: string };
  comments: { id: number; text: string }[];
}


interface ApiPost {
  id: number;
  userId: number;
  body: string;
}

interface PostStoreType {
  posts: Post[];
  getAllPosts: () => Promise<void>;
  likePost: (id: number) => void;
  addComment: (postId: number, text: string) => void;
  searchPosts: (query: string) => Post[];
}

export const usePostStore = create<PostStoreType>((set, get) => ({
  posts: [],
  
  getAllPosts: async () => {
    const res = await fetch("https://dummyjson.com/posts");
    const data = await res.json();

    const posts: Post[] = data.posts.map((post: ApiPost) => ({
      id: post.id,
      user: { 
        name: `User ${post.userId}`, 
        avatar: `https://i.pravatar.cc/150?img=${post.userId}` 
      },
      text: post.body,
      image: `https://picsum.photos/300/200?random=${post.id}`,
      likes: 0,
      comments: [],
    }));

    set({ posts });
  },

  likePost: (id: number) => {
    const updated = get().posts.map(post =>
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    );
    set({ posts: updated });
  },

  addComment: (postId: number, text: string) => {
    const updated = get().posts.map(post =>
      post.id === postId ? { ...post, comments: [...post.comments, { id: Date.now(), text }] } : post
    );
    set({ posts: updated });
  },

  searchPosts: (query: string) => {
    return get().posts.filter(post =>
      post.text.toLowerCase().includes(query.toLowerCase())
    );
  }
}));
