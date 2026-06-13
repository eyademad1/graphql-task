let { users, posts, comments } = require('./data');

const resolvers = {
  Query: {
    getAllUsers: () => users,
    getUserById: (_, { id }) => users.find(user => user.id === id),
    getAllPosts: () => posts,
    getPostById: (_, { id }) => posts.find(post => post.id === id),
    getAllComments: () => comments,
    getCommentById: (_, { id }) => comments.find(comment => comment.id === id),
    getPostsByUser: (_, { userId }) => posts.filter(post => post.userId === userId),
    getUserOfPost: (_, { postId }) => {
      const post = posts.find(p => p.id === postId);
      return users.find(u => u.id === post?.userId);
    },
    getCommentsOfPost: (_, { postId }) => comments.filter(comment => comment.postId === postId),
    getPostOfComment: (_, { commentId }) => {
      const comment = comments.find(c => c.id === commentId);
      return posts.find(p => p.id === comment?.postId);
    },
  },

  Mutation: {
    addUser: (_, { name, email }) => {
      const newUser = { id: String(users.length + 1), name, email };
      users.push(newUser);
      return newUser;
    },
    updateUser: (_, { id, name, email }) => {
      const user = users.find(u => u.id === id);
      if (user) {
        if (name) user.name = name;
        if (email) user.email = email;
      }
      return user;
    },
    deleteUser: (_, { id }) => {
      const index = users.findIndex(u => u.id === id);
      if (index !== -1) {
        const deletedUser = users.splice(index, 1)[0];
        return deletedUser;
      }
      return null;
    },
    addPost: (_, { title, content, userId }) => {
      const newPost = { id: String(posts.length + 1), title, content, userId };
      posts.push(newPost);
      return newPost;
    },
    updatePost: (_, { id, title, content }) => {
      const post = posts.find(p => p.id === id);
      if (post) {
        if (title) post.title = title;
        if (content) post.content = content;
      }
      return post;
    },
    deletePost: (_, { id }) => {
      const index = posts.findIndex(p => p.id === id);
      if (index !== -1) {
        return posts.splice(index, 1)[0];
      }
      return null;
    },
    addComment: (_, { text, userId, postId }) => {
      const newComment = { id: String(comments.length + 1), text, userId, postId };
      comments.push(newComment);
      return newComment;
    },
    updateComment: (_, { id, text }) => {
      const comment = comments.find(c => c.id === id);
      if (comment) {
        if (text) comment.text = text;
      }
      return comment;
    },
    deleteComment: (_, { id }) => {
      const index = comments.findIndex(c => c.id === id);
      if (index !== -1) {
        return comments.splice(index, 1)[0];
      }
      return null;
    },
  },

  User: {
    posts: (parent) => posts.filter(post => post.userId === parent.id),
  },
  Post: {
    author: (parent) => users.find(user => user.id === parent.userId),
    comments: (parent) => comments.filter(comment => comment.postId === parent.id),
  },
  Comment: {
    author: (parent) => users.find(user => user.id === parent.userId),
    post: (parent) => posts.find(post => post.id === parent.postId),
  },
};

module.exports = resolvers;
