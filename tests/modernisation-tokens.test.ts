import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { sync } from "glob";

const distPath = resolve("dist");
const modernisation = JSON.parse(readFileSync(resolve(distPath, "json/theme/modernisation.json"), "utf8"));

describe("modernisation tokens", () => {
  it("exports only the overrides, preserving mode references", () => {
    expect(modernisation).toEqual({
      buttonTypicalSecondaryBgActive: "var(--mode-color-action-grayscale-active-alt)",
      buttonTypicalSecondaryBgDefault: "var(--mode-color-none)",
      buttonTypicalSecondaryBgHover: "var(--mode-color-action-grayscale-hover-alt)",
      buttonTypicalSecondaryBorderActive: "var(--mode-color-action-grayscale-active)",
      buttonTypicalSecondaryBorderDefault: "var(--mode-color-action-grayscale-default-alt)",
      buttonTypicalSecondaryBorderHover: "var(--mode-color-action-grayscale-default)",
      buttonTypicalSecondaryInverseBgActive: "var(--mode-color-action-grayscale-inverse-active-alt)",
      buttonTypicalSecondaryInverseBgDefault: "var(--mode-color-none)",
      buttonTypicalSecondaryInverseBgHover: "var(--mode-color-action-grayscale-inverse-hover-alt)",
      buttonTypicalSecondaryInverseBorderActive: "var(--mode-color-action-grayscale-inverse-active)",
      buttonTypicalSecondaryInverseBorderDefault: "var(--mode-color-action-grayscale-inverse-default-alt)",
      buttonTypicalSecondaryInverseBorderHover: "var(--mode-color-action-grayscale-inverse-with-hover)",
      buttonTypicalTertiaryBgActive: "var(--mode-color-action-grayscale-active-alt)",
      buttonTypicalTertiaryBgDefault: "var(--mode-color-none)",
      buttonTypicalTertiaryBgHover: "var(--mode-color-action-grayscale-hover-alt)",
      buttonTypicalTertiaryBorderActive: "var(--mode-color-action-grayscale-active)",
      buttonTypicalTertiaryBorderDefault: "var(--mode-color-action-grayscale-default-alt)",
      buttonTypicalTertiaryBorderHover: "var(--mode-color-action-grayscale-default)",
      buttonTypicalTertiaryInverseBgActive: "var(--mode-color-action-grayscale-inverse-active-alt)",
      buttonTypicalTertiaryInverseBgDefault: "var(--mode-color-none)",
      buttonTypicalTertiaryInverseBgHover: "var(--mode-color-action-grayscale-inverse-hover-alt)",
      buttonTypicalTertiaryInverseBorderActive: "var(--mode-color-action-grayscale-inverse-active)",
      buttonTypicalTertiaryInverseBorderDefault: "var(--mode-color-action-grayscale-inverse-default-alt)",
      buttonTypicalTertiaryInverseBorderHover: "var(--mode-color-action-grayscale-inverse-with-hover)",
      buttonTypicalToggleBgActive: "var(--mode-color-action-grayscale-inverse-active)",
      buttonTypicalToggleBgActiveHover: "var(--mode-color-action-grayscale-hover-alt)",
      buttonTypicalToggleBgDefault: "var(--mode-color-generic-bg-faint)",
      buttonTypicalToggleBorderActive: "var(--mode-color-action-grayscale-default-alt)",
      buttonTypicalToggleBorderActiveHover: "var(--mode-color-action-grayscale-active)",
      buttonTypicalToggleBorderDefault: "var(--mode-color-none)",
      buttonTypicalToggleLabelActive: "var(--mode-color-action-grayscale-with-active-alt)",
      buttonTypicalToggleLabelActiveHover: "var(--mode-color-action-grayscale-with-active-alt)",
      containerModalBorderDefault: "var(--mode-color-none)",
      containerStandardBorderDefault: "var(--mode-color-generic-fg-delicate)",
      logoSageInverseBgDefault: "var(--mode-color-brand-default)",
      navPrimaryBgActive: "var(--mode-color-generic-bg-transparent-delicate)",
      navPrimaryBgDefault: "var(--mode-color-generic-surface-trace)",
      navPrimaryBgChild: "var(--mode-color-generic-surface-trace)",
      navPrimaryBgChildAlt: "var(--mode-color-generic-surface-trace)",
      navPrimaryBgHover: "var(--mode-color-generic-bg-transparent-faint)",
      navPrimaryBgSelected: "var(--mode-color-generic-bg-inverse-nought)",
      navPrimaryBorderDefault: "var(--mode-color-none)",
      navPrimaryDivider: "var(--mode-color-generic-fg-soft)",
      navPrimaryLabelActive: "var(--mode-color-action-nav-with-default)",
      navPrimaryLabelDefault: "var(--mode-color-action-nav-with-default)",
      navPrimaryLabelDefaultAlt: "var(--mode-color-generic-txt-moderate)",
      navPrimaryLabelHover: "var(--mode-color-action-nav-with-default)",
      tabBorderActiveAlt: "var(--mode-color-none)",
      tabBorderActiveOutline: "var(--mode-color-generic-surface-nought)",
      tabBorderDefault: "var(--mode-color-generic-fg-faint)",
      tabBgActive: "var(--mode-color-none)"
    });
    expect(Object.values(modernisation).every(value =>
      typeof value === "string" && /^var\(--mode-.*\)$/.test(value)
    )).toBe(true);
  });

  it("generates a single JSON artifact", () => {
    expect(sync("**/modernisation.*", { cwd: distPath })).toEqual(["json/theme/modernisation.json"]);
  });

  it("keeps overrides out of standard component outputs", () => {
    const nav = JSON.parse(readFileSync(resolve(distPath, "json/components/nav.json"), "utf8"));
    expect(nav.navPrimaryBgActive).toBe("var(--mode-color-action-nav-inverse-active)");
  });
});
