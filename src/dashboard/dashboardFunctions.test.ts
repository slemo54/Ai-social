import { describe, expect, it } from "vitest";
import {
  DASHBOARD_FUNCTIONS,
  parseDashboardFunctionId,
  readLabelsAndIconsForSelectedDashboardFunctions
} from "./dashboardFunctions";

describe("readLabelsAndIconsForSelectedDashboardFunctions", () => {
  it("returns meta for each selected id in order", () => {
    const selected = ["users", "overview", "settings"];
    const result = readLabelsAndIconsForSelectedDashboardFunctions(selected);

    expect(result.map((r) => r.id)).toEqual(
      selected.map((s) => parseDashboardFunctionId(s))
    );
    expect(result.map((r) => r.label)).toEqual(["Users", "Overview", "Settings"]);
    expect(result.map((r) => r.icon)).toEqual(["users", "layout-dashboard", "settings"]);
  });

  it("throws on unknown ids by default", () => {
    expect(() =>
      readLabelsAndIconsForSelectedDashboardFunctions(["overview", "nope"])
    ).toThrowError("Unknown dashboard function id: nope");
  });

  it("can ignore unknown ids", () => {
    const result = readLabelsAndIconsForSelectedDashboardFunctions(
      ["overview", "nope", "users"],
      { onUnknown: "ignore" }
    );
    expect(result.map((r) => r.id)).toEqual([
      parseDashboardFunctionId("overview"),
      parseDashboardFunctionId("users")
    ]);
  });
});

describe("DASHBOARD_FUNCTIONS", () => {
  it("has unique ids", () => {
    const ids = DASHBOARD_FUNCTIONS.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

