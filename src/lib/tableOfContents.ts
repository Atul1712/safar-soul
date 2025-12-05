export const generateTableOfContents = (content: string) => {
    if (!content) return [];

    const headings: { id: string; text: string; level: number }[] = [];
    const regex = /<h([2-3])[^>]*>(.*?)<\/h\1>/g;
    let match;

    while ((match = regex.exec(content)) !== null) {
        const level = parseInt(match[1]);
        const text = match[2].replace(/<[^>]*>/g, ""); // Strip HTML tags from text
        const id = text
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

        headings.push({ id, text, level });
    }

    return headings;
};

export const addHeadingIds = (content: string) => {
    if (!content) return "";

    return content.replace(/<h([2-3])>(.*?)<\/h\1>/g, (match, level, text) => {
        const cleanText = text.replace(/<[^>]*>/g, "");
        const id = cleanText
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
        return `<h${level} id="${id}">${text}</h${level}>`;
    });
};
