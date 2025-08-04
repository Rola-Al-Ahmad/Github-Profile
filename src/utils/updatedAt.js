const formatUpdatedAt = (updated_at) => {
    const date = new Date(updated_at);

    if (isNaN(date)) return "Invalid date";
    
    const now = new Date();
    const diffMs = Math.abs(now - date);

    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffWeeks = Math.floor(diffDays / 7);
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays === 2) return "2 days ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30)
        return `${diffWeeks} ${diffWeeks === 1 ? "week" : "weeks"} ago`;
    if (diffDays < 365)
        return `${diffMonths} ${diffMonths === 1 ? "month" : "months"} ago`;
    if (diffYears >= 1)
        return `${diffYears} ${diffYears === 1 ? "year" : "years"} ago`;

    // Fallback full date
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
};

export default formatUpdatedAt;