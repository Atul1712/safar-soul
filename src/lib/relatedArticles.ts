export const getRelatedArticles = (currentPost: any, allPosts: any[], limit: number = 3) => {
    if (!currentPost || !allPosts) return [];

    const related = allPosts
        .filter((post) => post.id !== currentPost.id)
        .map((post) => {
            let score = 0;

            // Check for matching category
            if (post.category === currentPost.category) {
                score += 2;
            }

            // Check for matching tags
            if (post.tags && currentPost.tags) {
                const matchingTags = post.tags.filter((tag: string) =>
                    currentPost.tags.includes(tag)
                );
                score += matchingTags.length;
            }

            return { ...post, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);

    return related;
};
