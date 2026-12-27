import { test } from "node:test";
import { strict as assert } from "node:assert";
import { timeSample } from "../app/(home)/time/sync.ts";
import { moonPhase } from "../app/(home)/time/moon.ts";

test("time samples require a fractional timestamp and a reasonable round trip", () => {
    assert.deepEqual(timeSample("2026-01-01T00:00:00.250Z", 100, 300), {
        time: Date.UTC(2026, 0, 1, 0, 0, 0, 250),
        midpoint: 200,
        delay: 200,
    });
    assert.equal(timeSample("2026-01-01T00:00:00Z", 0, 100), null);
    assert.equal(timeSample("invalid", 0, 100), null);
    assert.equal(timeSample("2026-01-01T00:00:00.250Z", 0, 2001), null);
    assert.equal(timeSample("2026-01-01T00:00:00.250Z", 100, 0), null);
});

test("moon age wraps around the reference new moon", () => {
    const epoch = Date.UTC(2000, 0, 6, 18, 14);
    assert.equal(moonPhase(new Date(epoch)).name, "New moon");
    assert.equal(moonPhase(new Date(epoch + (29.530588853 * 86400000) / 2)).name, "Full moon");
    assert.ok(moonPhase(new Date(epoch - 86400000)).age > 28);
});
