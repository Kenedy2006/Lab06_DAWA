import postService from "../services/postService.js";

class PostController {
    async create(req, res) {
        try {
            const { userId } = req.body;
            await postService.createPost(userId, req.body);
            res.redirect("/posts");
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async edit(req, res) {
        const post = await postService.getPostById(req.params.id);
        res.render("editPost", { post });
    }

    async update(req, res) {
        await postService.updatePost(req.params.id, req.body);
        res.redirect("/posts");
    }


    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            console.log(posts);
            res.render("posts", { posts }); // Renderiza la vista posts/index.ejs
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async delete(req, res) {
    try {
        await postService.deletePost(req.params.id);
        res.redirect("/posts");
    } catch (error) {
        res.status(500).send(error.message);
    }
    }


}

export default new PostController();
