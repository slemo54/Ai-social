export type Brand<T, B extends string> = T & { readonly __brand: B };

export type DashboardFunctionId = Brand<string, "DashboardFunctionId">;

export type DashboardFunctionMeta = Readonly<{
  id: DashboardFunctionId;
  label: string;
  icon: string;
}>;

const asDashboardFunctionIdUnchecked = (value: string) =>
  value as DashboardFunctionId;

export const DASHBOARD_FUNCTIONS = [
  { id: asDashboardFunctionIdUnchecked("overview"), label: "Overview", icon: "layout-dashboard" },
  { id: asDashboardFunctionIdUnchecked("analytics"), label: "Analytics", icon: "chart-line" },
  { id: asDashboardFunctionIdUnchecked("users"), label: "Users", icon: "users" },
  { id: asDashboardFunctionIdUnchecked("settings"), label: "Settings", icon: "settings" }
] as const satisfies readonly DashboardFunctionMeta[];

export type KnownDashboardFunctionId = (typeof DASHBOARD_FUNCTIONS)[number]["id"];

const META_BY_ID: ReadonlyMap<KnownDashboardFunctionId, DashboardFunctionMeta> =
  new Map(DASHBOARD_FUNCTIONS.map((m) => [m.id, m]));

export function parseDashboardFunctionId(value: string): KnownDashboardFunctionId | null {
  const candidate = asDashboardFunctionIdUnchecked(value);
  // cast-safe because we only return if present in the map
  return META_BY_ID.has(candidate as KnownDashboardFunctionId)
    ? (candidate as KnownDashboardFunctionId)
    : null;
}

export type ReadSelectedDashboardOptions = Readonly<{
  onUnknown?: "throw" | "ignore";
}>;

export function readLabelsAndIconsForSelectedDashboardFunctions(
  selected: readonly string[],
  options: ReadSelectedDashboardOptions = {}
): readonly DashboardFunctionMeta[] {
  const onUnknown = options.onUnknown ?? "throw";

  const result: DashboardFunctionMeta[] = [];
  for (const raw of selected) {
    const id = parseDashboardFunctionId(raw);
    if (!id) {
      if (onUnknown === "ignore") continue;
      throw new Error(`Unknown dashboard function id: ${raw}`);
    }
    result.push(META_BY_ID.get(id)!);
  }
  return result;
}

