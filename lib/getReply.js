import chatData from "./chat-data.json";

function normalize(text) {
    return text.toLowerCase().replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();
}

function matchesKeyword(question, keyword) {
    const q = normalize(question);
    const k = normalize(keyword);
    if (!k) return false;
    return q.includes(k);
}

/**
 * @param {string} question
 * @returns {string}
 */
export function getReply(question) {
    const q = normalize(question);
    if (!q) return chatData.defaultReply;

    const offTopic = chatData.offTopic;
    if (offTopic?.keywords?.some((kw) => matchesKeyword(q, kw))) {
        return offTopic.reply;
    }

    /** Prefer the longest matching keyword so specific demo questions beat short terms like "dispatch". */
    let bestReply = null;
    let bestKeywordLength = 0;

    for (const entry of chatData.answers ?? []) {
        for (const kw of entry.keywords ?? []) {
            if (!matchesKeyword(q, kw)) continue;
            const len = normalize(kw).length;
            if (len > bestKeywordLength) {
                bestKeywordLength = len;
                bestReply = entry.reply;
            }
        }
    }

    if (bestReply) return bestReply;

    return chatData.defaultReply;
}