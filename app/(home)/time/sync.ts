export function timeSample(timestamp: string, start: number, end: number) {
    const time = Date.parse(timestamp);
    const delay = end - start;
    if (!Number.isFinite(time) || !/\.\d{3,}Z$/.test(timestamp) || delay < 0 || delay > 2000) return null;
    return { time, midpoint: (start + end) / 2, delay };
}
