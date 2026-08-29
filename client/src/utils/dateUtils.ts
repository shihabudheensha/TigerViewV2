export const formatDateTime = (
    date: string | null
): string => {
    if (!date) {
        return "";
    }

     const formattedDate = new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });

    return formattedDate.replace(/\b(am|pm)\b/i, (match) =>
        match.toUpperCase()
    );
};