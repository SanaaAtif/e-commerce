import { useEffect, useState } from "react";

// Blog posts come from the free dummyjson posts API.
function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/posts?limit=12")
      .then((r) => r.json())
      .then((d) => setPosts(d.posts || []))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mar">
      <h1 className="mb-8 text-center text-4xl font-bold">Blog</h1>
      {loading ? (
        <p className="py-16 text-center">Loading...</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="rounded-xl border border-gray-200 p-6">
              <div className="mb-3 flex flex-wrap gap-2">
                {post.tags?.map((t) => (
                  <span key={t} className="rounded-full bg-[#f3f3f3] px-3 py-1 text-xs">#{t}</span>
                ))}
              </div>
              <h2 className="mb-2 text-xl font-semibold capitalize">{post.title}</h2>
              <p className="line-clamp-4 text-sm leading-6 text-[#7b7b7b]">{post.body}</p>
              <p className="mt-4 text-xs text-gray-400">{post.views} views</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default Blog;
