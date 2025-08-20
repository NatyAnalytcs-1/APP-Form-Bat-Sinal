
export function generateCallId() {
    const timestamp = new Date().getTime();
    const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `BAT-CALL-${timestamp}-${randomPart}`;
}