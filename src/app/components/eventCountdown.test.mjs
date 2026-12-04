import test from "node:test";
import assert from "node:assert/strict";
import { getCountdown, getEventSchedule, SESSIONS } from "./eventCountdown.mjs";

const at = (time) => getCountdown(Date.parse(time));

test("the 12 December IST session corresponds to 04:30–13:30 UTC", () => {
  assert.deepEqual(SESSIONS.map(({ start, end }) => [new Date(start).toISOString(), new Date(end).toISOString()]), [
    ["2026-12-12T04:30:00.000Z", "2026-12-12T13:30:00.000Z"],
  ]);
});

test("the hero schedule displays the configured dates and shared hours", () => {
  assert.deepEqual(getEventSchedule(), {
    dates: [{ date: "2026-12-12", label: "12 December 2026" }],
    timings: [{ range: "10:00 AM – 7:00 PM" }],
  });
});

test("events spanning months display each date and its own hours in IST", () => {
  const schedule = getEventSchedule([
    { start: Date.parse("2026-11-30T03:30Z"), end: Date.parse("2026-11-30T14:30Z") },
    { start: Date.parse("2026-11-30T19:30Z"), end: Date.parse("2026-12-01T04:30Z") },
  ]);

  assert.deepEqual(schedule, {
    dates: [
      { date: "2026-11-30", label: "30 November 2026" },
      { date: "2026-12-01", label: "1 December 2026" },
    ],
    timings: [
      { date: "2026-11-30", label: "30 November 2026", range: "9:00 AM – 8:00 PM" },
      { date: "2026-12-01", label: "1 December 2026", range: "1:00 AM – 10:00 AM" },
    ],
  });
});

test("countdown rolls days, hours, minutes and seconds without going negative", () => {
  assert.deepEqual(at("2026-12-11T10:00:00+05:30").values, ["01", "00", "00", "00"]);
  assert.deepEqual(at("2026-12-11T10:00:01+05:30").values, ["00", "23", "59", "59"]);
  assert.deepEqual(at("2026-12-12T09:59:00+05:30").values, ["00", "00", "01", "00"]);
  assert.equal(at("2026-12-12T09:59:59.999+05:30").remaining, 1);
});

test("the session is live from 10 AM until the final millisecond before 7 PM IST", () => {
  const start = at("2026-12-12T10:00:00+05:30");
  assert.equal(start.phase, "live");
  assert.deepEqual(start.values, ["00", "09", "00", "00"]);
  const last = at("2026-12-12T18:59:59.999+05:30");
  assert.equal(last.phase, "live");
  assert.equal(last.remaining, 1);
});

test("event ends exactly at 7 PM and stays at zero", () => {
  for (const time of ["2026-12-12T19:00:00+05:30", "2026-12-13T00:00:00Z"]) {
    const result = at(time);
    assert.equal(result.phase, "ended");
    assert.deepEqual(result.values, ["00", "00", "00", "00"]);
    assert.equal(result.announcement, "Event has ended.");
  }
});

test("equivalent visitor timezones give identical countdowns", () => {
  assert.deepEqual(at("2026-12-12T04:00:00Z"), at("2026-12-11T23:00:00-05:00"));
});

test("announcements stay quiet between minute changes and report phase transitions", () => {
  assert.equal(at("2026-12-11T10:00:01+05:30").announcement, at("2026-12-11T10:00:45+05:30").announcement);
  assert.match(at("2026-12-12T09:59:59+05:30").announcement, /less than one minute/);
  assert.match(at("2026-12-12T10:00:00+05:30").announcement, /Session live/);
});
