import { db, isFirebaseConnected } from '../config/firebase.js';

// Initial seed data for seamless out-of-the-box operation & testing
const initialData = {
  users: [
    {
      id: 'usr-admin-01',
      name: 'Elena Rostova',
      email: 'admin@luminary.com',
      passwordHash: '$2a$10$7R.v9V4aA5u2Hn3tXn.xOuXkQ.g/fG0zJp3uH4zN3tXn.xOuXkQ.g', // password: Password123!
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      bio: 'Chief Editor & Platform Admin at Luminary Blogs.',
      status: 'active',
      createdAt: '2026-01-10T08:00:00.000Z'
    },
    {
      id: 'usr-author-01',
      name: 'Marcus Vance',
      email: 'author@luminary.com',
      passwordHash: '$2a$10$7R.v9V4aA5u2Hn3tXn.xOuXkQ.g/fG0zJp3uH4zN3tXn.xOuXkQ.g', // password: Password123!
      role: 'author',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      bio: 'Senior Software Architect and Artificial Intelligence Researcher.',
      status: 'active',
      createdAt: '2026-02-14T10:30:00.000Z'
    },
    {
      id: 'usr-reader-01',
      name: 'Sophia Chen',
      email: 'reader@luminary.com',
      passwordHash: '$2a$10$7R.v9V4aA5u2Hn3tXn.xOuXkQ.g/fG0zJp3uH4zN3tXn.xOuXkQ.g', // password: Password123!
      role: 'reader',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      bio: 'Avid tech enthusiast and digital creator.',
      status: 'active',
      createdAt: '2026-03-01T14:15:00.000Z'
    }
  ],
  categories: [
    { id: 'cat-01', name: 'Technology', slug: 'technology', description: 'Artificial Intelligence, Web Development, Cloud Computing, and Tech Trends.', icon: 'Cpu', count: 5 },
    { id: 'cat-02', name: 'Design & UI/UX', slug: 'design', description: 'User Experience, Micro-interactions, Design Systems, and Glassmorphism.', icon: 'Palette', count: 3 },
    { id: 'cat-03', name: 'Engineering', slug: 'engineering', description: 'System Architecture, Microservices, Performance Tuning, and Backend Systems.', icon: 'Code', count: 4 },
    { id: 'cat-04', name: 'AI & Data Science', slug: 'ai-data-science', description: 'Machine Learning models, LLM architectures, Data Engineering, and Analytics.', icon: 'Sparkles', count: 4 },
    { id: 'cat-05', name: 'Career & Productivity', slug: 'career-productivity', description: 'DevOps workflow, Async work cultures, Developer productivity, and Growth.', icon: 'TrendingUp', count: 2 }
  ],
  blogs: [
    {
      id: 'blog-01',
      title: 'Architecting Scalable Microservices with Node.js and Event-Driven Queues',
      subtitle: 'A deep dive into distributed systems, event loops, and high-throughput messaging.',
      coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200',
      content: '<h2>Introduction</h2><p>In modern cloud engineering, building applications that scale horizontally under heavy traffic requires careful architectural decomposition. Event-driven architecture decoupled with message queues like NATS or Redis Streams enables robust system resilience.</p><h3>Key Principles</h3><ul><li><strong>Decoupled Services:</strong> Services communicate asynchronously via message buses.</li><li><strong>Idempotent Handlers:</strong> Retries must not mutate state duplicatedly.</li><li><strong>Distributed Tracing:</strong> Correlation IDs across service boundaries.</li></ul><pre><code>const publishEvent = async (topic, payload) => {\n  await eventBus.publish(topic, JSON.stringify(payload));\n};</code></pre><blockquote>"Scalability is about managing state efficiently across asynchronous boundaries."</blockquote>',
      authorId: 'usr-author-01',
      authorName: 'Marcus Vance',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      category: 'Engineering',
      tags: ['Node.js', 'Architecture', 'Microservices', 'Distributed Systems'],
      status: 'published',
      featured: true,
      trending: true,
      readingTime: '6 min read',
      viewsCount: 1420,
      likesCount: 89,
      bookmarksCount: 42,
      commentsCount: 3,
      createdAt: '2026-07-15T12:00:00.000Z',
      updatedAt: '2026-07-18T15:30:00.000Z'
    },
    {
      id: 'blog-02',
      title: 'Designing Next-Gen Dark Interfaces with Glassmorphism and Tailwind CSS',
      subtitle: 'Crafting visually stunning user experiences with vibrant gradients and frosted glass effects.',
      coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
      content: '<h2>The Science of Visual Depth</h2><p>Dark mode interfaces have evolved past monochromatic gray backgrounds. Modern UI design relies on layered visual hierarchy, subtle ambient glow, and translucent glass aesthetics.</p><h3>Tailwind Utility Stack</h3><p>Using <code>backdrop-blur-md</code> combined with <code>bg-slate-900/80</code> and vibrant border highlights yields tactile visual depth.</p><pre><code>&lt;div class="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-6"&gt;\n  &lt;h3 class="text-white font-bold"&gt;Glassmorphic Card&lt;/h3&gt;\n&lt;/div&gt;</code></pre>',
      authorId: 'usr-admin-01',
      authorName: 'Elena Rostova',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      category: 'Design & UI/UX',
      tags: ['TailwindCSS', 'UI/UX', 'Dark Mode', 'Glassmorphism'],
      status: 'published',
      featured: true,
      trending: true,
      readingTime: '4 min read',
      viewsCount: 2310,
      likesCount: 164,
      bookmarksCount: 95,
      commentsCount: 5,
      createdAt: '2026-07-10T09:15:00.000Z',
      updatedAt: '2026-07-11T10:00:00.000Z'
    },
    {
      id: 'blog-03',
      title: 'The Future of Autonomous LLM Agents in Full-Stack Software Development',
      subtitle: 'How agentic workflows and multi-modal models are reshaping modern coding environments.',
      coverImage: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=1200',
      content: '<h2>Beyond Static Code Completion</h2><p>AI assistants have transitioned from simple single-turn auto-completers into autonomous partner agents capable of understanding full context trees, executing shell commands, debugging tracebacks, and authoring technical documentation.</p><h3>Key Pillars of Agentic Execution</h3><ul><li><strong>Tool Invocation:</strong> Dynamic invocation of compilers, linters, and network tools.</li><li><strong>Planning & Context Memory:</strong> Structuring multi-phase implementation plans.</li><li><strong>Self-Verification:</strong> Running automated test suites before committing code.</li></ul>',
      authorId: 'usr-author-01',
      authorName: 'Marcus Vance',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      category: 'AI & Data Science',
      tags: ['AI', 'LLM', 'Machine Learning', 'Automation'],
      status: 'published',
      featured: false,
      trending: true,
      readingTime: '8 min read',
      viewsCount: 3100,
      likesCount: 240,
      bookmarksCount: 130,
      commentsCount: 8,
      createdAt: '2026-07-05T14:20:00.000Z',
      updatedAt: '2026-07-06T16:00:00.000Z'
    },
    {
      id: 'blog-04',
      title: 'Mastering React 19 State Management & Server Components',
      subtitle: 'Understanding Actions, useActionState, and optimal client-side caching strategies.',
      coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200',
      content: '<h2>React Evolution</h2><p>With React 19, server components and hooks simplify state synchronization without boilerplates. Let us review optimal patterns for high-performance React frontends.</p>',
      authorId: 'usr-author-01',
      authorName: 'Marcus Vance',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      category: 'Technology',
      tags: ['React', 'Frontend', 'JavaScript', 'Performance'],
      status: 'published',
      featured: false,
      trending: false,
      readingTime: '5 min read',
      viewsCount: 850,
      likesCount: 45,
      bookmarksCount: 18,
      commentsCount: 2,
      createdAt: '2026-07-01T11:00:00.000Z',
      updatedAt: '2026-07-01T11:00:00.000Z'
    }
  ],
  comments: [
    {
      id: 'cmt-01',
      blogId: 'blog-01',
      userId: 'usr-reader-01',
      userName: 'Sophia Chen',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      content: 'Insightful breakdown! The section on idempotent handlers saved our deployment pipeline last week.',
      createdAt: '2026-07-16T10:14:00.000Z'
    },
    {
      id: 'cmt-02',
      blogId: 'blog-01',
      userId: 'usr-admin-01',
      userName: 'Elena Rostova',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      content: 'Great architectural insights, Marcus. Highly recommended reading for our engineering teams.',
      createdAt: '2026-07-17T08:30:00.000Z'
    },
    {
      id: 'cmt-03',
      blogId: 'blog-02',
      userId: 'usr-reader-01',
      userName: 'Sophia Chen',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      content: 'The glassmorphic card snippet worked like magic in my personal portfolio!',
      createdAt: '2026-07-12T14:45:00.000Z'
    }
  ],
  likes: [
    { id: 'like-01', blogId: 'blog-01', userId: 'usr-reader-01' },
    { id: 'like-02', blogId: 'blog-01', userId: 'usr-admin-01' },
    { id: 'like-03', blogId: 'blog-02', userId: 'usr-reader-01' }
  ],
  bookmarks: [
    { id: 'bm-01', blogId: 'blog-01', userId: 'usr-reader-01', createdAt: '2026-07-16T11:00:00.000Z' },
    { id: 'bm-02', blogId: 'blog-02', userId: 'usr-reader-01', createdAt: '2026-07-12T15:00:00.000Z' }
  ],
  reports: [
    {
      id: 'rep-01',
      blogId: 'blog-04',
      reportedBy: 'usr-reader-01',
      reason: 'Outdated code snippet example',
      status: 'pending',
      createdAt: '2026-07-02T09:00:00.000Z'
    }
  ]
};

// Global memory cache for local persistent mode
let store = { ...initialData };

export const DataStore = {
  // USERS
  async getUsers() {
    if (isFirebaseConnected && db) {
      const snap = await db.collection('users').get();
      return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    }
    return store.users;
  },

  async getUserById(id) {
    if (isFirebaseConnected && db) {
      const doc = await db.collection('users').doc(id).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    }
    return store.users.find(u => u.id === id) || null;
  },

  async getUserByEmail(email) {
    if (isFirebaseConnected && db) {
      const snap = await db.collection('users').where('email', '==', email.toLowerCase()).get();
      if (snap.empty) return null;
      const doc = snap.docs[0];
      return { id: doc.id, ...doc.data() };
    }
    return store.users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  },

  async createUser(userData) {
    const newUser = {
      id: `usr-${Date.now()}`,
      status: 'active',
      createdAt: new Date().toISOString(),
      ...userData
    };
    if (isFirebaseConnected && db) {
      await db.collection('users').doc(newUser.id).set(newUser);
    } else {
      store.users.push(newUser);
    }
    return newUser;
  },

  async updateUser(id, updates) {
    if (isFirebaseConnected && db) {
      await db.collection('users').doc(id).update(updates);
      return this.getUserById(id);
    }
    const idx = store.users.findIndex(u => u.id === id);
    if (idx !== -1) {
      store.users[idx] = { ...store.users[idx], ...updates };
      return store.users[idx];
    }
    return null;
  },

  async deleteUser(id) {
    if (isFirebaseConnected && db) {
      await db.collection('users').doc(id).delete();
      return true;
    }
    store.users = store.users.filter(u => u.id !== id);
    return true;
  },

  // BLOGS
  async getBlogs({ category, tag, search, status = 'published', authorId, sortBy = 'latest' } = {}) {
    let blogsList = [];
    if (isFirebaseConnected && db) {
      let query = db.collection('blogs');
      if (status) query = query.where('status', '==', status);
      if (category) query = query.where('category', '==', category);
      if (authorId) query = query.where('authorId', '==', authorId);
      const snap = await query.get();
      blogsList = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } else {
      blogsList = [...store.blogs];
      if (status) blogsList = blogsList.filter(b => b.status === status);
      if (category) blogsList = blogsList.filter(b => b.category.toLowerCase() === category.toLowerCase());
      if (authorId) blogsList = blogsList.filter(b => b.authorId === authorId);
    }

    if (tag) {
      blogsList = blogsList.filter(b => b.tags && b.tags.some(t => t.toLowerCase() === tag.toLowerCase()));
    }

    if (search) {
      const q = search.toLowerCase();
      blogsList = blogsList.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.subtitle.toLowerCase().includes(q) ||
        b.content.toLowerCase().includes(q) ||
        (b.tags && b.tags.some(t => t.toLowerCase().includes(q)))
      );
    }

    // Sorting logic
    if (sortBy === 'popular') {
      blogsList.sort((a, b) => (b.likesCount + b.bookmarksCount) - (a.likesCount + a.bookmarksCount));
    } else if (sortBy === 'most-viewed') {
      blogsList.sort((a, b) => b.viewsCount - a.viewsCount);
    } else {
      // default: latest
      blogsList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return blogsList;
  },

  async getBlogById(id) {
    if (isFirebaseConnected && db) {
      const doc = await db.collection('blogs').doc(id).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    }
    return store.blogs.find(b => b.id === id) || null;
  },

  async createBlog(blogData) {
    const newBlog = {
      id: `blog-${Date.now()}`,
      status: blogData.status || 'published',
      featured: blogData.featured || false,
      trending: false,
      viewsCount: 0,
      likesCount: 0,
      bookmarksCount: 0,
      commentsCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...blogData
    };
    if (isFirebaseConnected && db) {
      await db.collection('blogs').doc(newBlog.id).set(newBlog);
    } else {
      store.blogs.unshift(newBlog);
    }
    return newBlog;
  },

  async updateBlog(id, updates) {
    const updatePayload = {
      ...updates,
      updatedAt: new Date().toISOString()
    };
    if (isFirebaseConnected && db) {
      await db.collection('blogs').doc(id).update(updatePayload);
      return this.getBlogById(id);
    }
    const idx = store.blogs.findIndex(b => b.id === id);
    if (idx !== -1) {
      store.blogs[idx] = { ...store.blogs[idx], ...updatePayload };
      return store.blogs[idx];
    }
    return null;
  },

  async deleteBlog(id) {
    if (isFirebaseConnected && db) {
      await db.collection('blogs').doc(id).delete();
    } else {
      store.blogs = store.blogs.filter(b => b.id !== id);
    }
    return true;
  },

  async incrementViews(id) {
    const blog = await this.getBlogById(id);
    if (blog) {
      await this.updateBlog(id, { viewsCount: (blog.viewsCount || 0) + 1 });
    }
  },

  // CATEGORIES
  async getCategories() {
    if (isFirebaseConnected && db) {
      const snap = await db.collection('categories').get();
      return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    }
    return store.categories;
  },

  async createCategory(catData) {
    const newCat = {
      id: `cat-${Date.now()}`,
      slug: catData.name.toLowerCase().replace(/\s+/g, '-'),
      count: 0,
      ...catData
    };
    if (isFirebaseConnected && db) {
      await db.collection('categories').doc(newCat.id).set(newCat);
    } else {
      store.categories.push(newCat);
    }
    return newCat;
  },

  async updateCategory(id, updates) {
    if (isFirebaseConnected && db) {
      await db.collection('categories').doc(id).update(updates);
      return true;
    }
    const idx = store.categories.findIndex(c => c.id === id);
    if (idx !== -1) {
      store.categories[idx] = { ...store.categories[idx], ...updates };
      return store.categories[idx];
    }
    return null;
  },

  async deleteCategory(id) {
    if (isFirebaseConnected && db) {
      await db.collection('categories').doc(id).delete();
    } else {
      store.categories = store.categories.filter(c => c.id !== id);
    }
    return true;
  },

  // COMMENTS
  async getCommentsByBlogId(blogId) {
    if (isFirebaseConnected && db) {
      const snap = await db.collection('comments').where('blogId', '==', blogId).get();
      return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    }
    return store.comments.filter(c => c.blogId === blogId);
  },

  async createComment(commentData) {
    const newComment = {
      id: `cmt-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...commentData
    };
    if (isFirebaseConnected && db) {
      await db.collection('comments').doc(newComment.id).set(newComment);
    } else {
      store.comments.unshift(newComment);
    }

    // Increment comment count on blog
    const blog = await this.getBlogById(commentData.blogId);
    if (blog) {
      await this.updateBlog(blog.id, { commentsCount: (blog.commentsCount || 0) + 1 });
    }

    return newComment;
  },

  async deleteComment(id) {
    const cmt = store.comments.find(c => c.id === id);
    if (isFirebaseConnected && db) {
      await db.collection('comments').doc(id).delete();
    } else {
      store.comments = store.comments.filter(c => c.id !== id);
    }
    if (cmt) {
      const blog = await this.getBlogById(cmt.blogId);
      if (blog && blog.commentsCount > 0) {
        await this.updateBlog(blog.id, { commentsCount: blog.commentsCount - 1 });
      }
    }
    return true;
  },

  // LIKES
  async toggleLike({ blogId, userId }) {
    let existing = null;
    if (isFirebaseConnected && db) {
      const snap = await db.collection('likes').where('blogId', '==', blogId).where('userId', '==', userId).get();
      if (!snap.empty) existing = snap.docs[0].id;
    } else {
      const found = store.likes.find(l => l.blogId === blogId && l.userId === userId);
      if (found) existing = found.id;
    }

    const blog = await this.getBlogById(blogId);
    if (!blog) throw new Error('Blog post not found');

    if (existing) {
      // Unlike
      if (isFirebaseConnected && db) {
        await db.collection('likes').doc(existing).delete();
      } else {
        store.likes = store.likes.filter(l => l.id !== existing);
      }
      await this.updateBlog(blogId, { likesCount: Math.max(0, (blog.likesCount || 0) - 1) });
      return { liked: false, likesCount: Math.max(0, (blog.likesCount || 0) - 1) };
    } else {
      // Like
      const newLike = { id: `like-${Date.now()}`, blogId, userId };
      if (isFirebaseConnected && db) {
        await db.collection('likes').doc(newLike.id).set(newLike);
      } else {
        store.likes.push(newLike);
      }
      await this.updateBlog(blogId, { likesCount: (blog.likesCount || 0) + 1 });
      return { liked: true, likesCount: (blog.likesCount || 0) + 1 };
    }
  },

  async getUserLikes(userId) {
    if (isFirebaseConnected && db) {
      const snap = await db.collection('likes').where('userId', '==', userId).get();
      return snap.docs.map(doc => doc.data());
    }
    return store.likes.filter(l => l.userId === userId);
  },

  // BOOKMARKS
  async toggleBookmark({ blogId, userId }) {
    let existing = null;
    if (isFirebaseConnected && db) {
      const snap = await db.collection('bookmarks').where('blogId', '==', blogId).where('userId', '==', userId).get();
      if (!snap.empty) existing = snap.docs[0].id;
    } else {
      const found = store.bookmarks.find(b => b.blogId === blogId && b.userId === userId);
      if (found) existing = found.id;
    }

    const blog = await this.getBlogById(blogId);
    if (!blog) throw new Error('Blog post not found');

    if (existing) {
      if (isFirebaseConnected && db) {
        await db.collection('bookmarks').doc(existing).delete();
      } else {
        store.bookmarks = store.bookmarks.filter(b => b.id !== existing);
      }
      await this.updateBlog(blogId, { bookmarksCount: Math.max(0, (blog.bookmarksCount || 0) - 1) });
      return { bookmarked: false, bookmarksCount: Math.max(0, (blog.bookmarksCount || 0) - 1) };
    } else {
      const newBm = { id: `bm-${Date.now()}`, blogId, userId, createdAt: new Date().toISOString() };
      if (isFirebaseConnected && db) {
        await db.collection('bookmarks').doc(newBm.id).set(newBm);
      } else {
        store.bookmarks.push(newBm);
      }
      await this.updateBlog(blogId, { bookmarksCount: (blog.bookmarksCount || 0) + 1 });
      return { bookmarked: true, bookmarksCount: (blog.bookmarksCount || 0) + 1 };
    }
  },

  async getUserBookmarks(userId) {
    let userBms = [];
    if (isFirebaseConnected && db) {
      const snap = await db.collection('bookmarks').where('userId', '==', userId).get();
      userBms = snap.docs.map(doc => doc.data());
    } else {
      userBms = store.bookmarks.filter(b => b.userId === userId);
    }
    const blogIds = userBms.map(b => b.blogId);
    const allBlogs = await this.getBlogs({ status: null });
    return allBlogs.filter(b => blogIds.includes(b.id));
  },

  // ANALYTICS & ADMIN OVERVIEW
  async getAdminAnalytics() {
    const users = await this.getUsers();
    const blogs = await this.getBlogs({ status: null });
    const categories = await this.getCategories();
    const comments = store.comments;
    const likes = store.likes;

    const totalUsers = users.length;
    const totalBlogs = blogs.length;
    const totalCategories = categories.length;
    const totalComments = comments.length;
    const totalLikes = likes.length;

    // Monthly post metrics simulation
    const monthlyPosts = [
      { month: 'Jan', posts: 12, views: 3400 },
      { month: 'Feb', posts: 18, views: 5200 },
      { month: 'Mar', posts: 24, views: 7800 },
      { month: 'Apr', posts: 15, views: 6100 },
      { month: 'May', posts: 28, views: 9500 },
      { month: 'Jun', posts: 35, views: 12400 },
      { month: 'Jul', posts: 42, views: 16800 }
    ];

    // Popular categories count map
    const categoryDistribution = categories.map(cat => ({
      name: cat.name,
      value: blogs.filter(b => b.category === cat.name).length
    }));

    return {
      stats: {
        totalUsers,
        totalBlogs,
        totalCategories,
        totalComments,
        totalLikes
      },
      monthlyPosts,
      categoryDistribution,
      recentUsers: users.slice(-5).reverse(),
      recentBlogs: blogs.slice(-5)
    };
  }
};
