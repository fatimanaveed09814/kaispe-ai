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

    for (const entry of chatData.answers ?? []) {
        if (entry.keywords?.some((kw) => matchesKeyword(q, kw))) {
            return entry.reply;
        }
    }

    return chatData.defaultReply;
}