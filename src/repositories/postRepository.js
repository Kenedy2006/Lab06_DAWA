import Post from "../models/Post.js";

class PostRepository {
  async create(post) {
    // asigna createdAt y updatedAt automáticamente
    post.createdAt = new Date();
    post.updatedAt = new Date();
    return await Post.create(post);
  }

  async findAll() {
    return await Post.find().populate("user");
  }

  async findByUser(userId) {
    return await Post.find({ user: userId }).populate("user");
  }

  async update(postId, postData) {
    postData.updatedAt = new Date(); // actualizar timestamp
    return await Post.findByIdAndUpdate(postId, postData, { new: true });
  }

  async delete(postId) {
    return await Post.findByIdAndDelete(postId);
  }
}

export default new PostRepository();
