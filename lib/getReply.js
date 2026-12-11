import chatData from "./chat-data.json";
import procurebotChatData from "./procurebot-chat-data.json";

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
 * Prefer the longest matching keyword so specific demo questions beat short terms.
 * @param {typeof chatData} data
 * @param {string} question
 * @returns {string}
 */
function replyFrom(data, question) {
    const q = normalize(question);
    if (!q) return data.defaultReply;

    const offTopic = data.offTopic;
    if (offTopic?.keywords?.some((kw) => matchesKeyword(q, kw))) {
        return offTopic.reply;
    }

    let bestReply = null;
    let bestKeywordLength = 0;

    for (const entry of data.answers ?? []) {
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

    return data.defaultReply;
}

/**
 * @param {string} question
 * @returns {string}
 */
export function getReply(question) {
    return replyFrom(chatData, question);
}

/**
 * @param {string} question
 * @returns {string}
 */
export function getProcureReply(question) {
    return replyFrom(procurebotChatData, question);
}

/**
 * @param {string} slug
 * @returns {string}
 */
export function getQueryLimitReply(slug) {
    if (slug === "myprocurebot") return procurebotChatData.queryLimitReply;
    return chatData.queryLimitReply;
}