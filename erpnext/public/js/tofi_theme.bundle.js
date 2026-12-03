// Tofi ERP: brand colours for charts.
//
// Frappe and ERPNext charts go through frappe.Chart (frappe-charts). When a chart
// does not set its own colours, it now gets the Tofi palette instead of the stock
// pink/blue/green one. Colours chosen on a Dashboard Chart or in a report are kept.

(() => {
	const Base = frappe.Chart;
	if (!Base || Base.__tofi) return;

	const LIGHT = ["#1D1D1F", "#A3C23A", "#A1A1AA", "#F2A65A", "#0E7490", "#B54708", "#7C3AED", "#4F6300"];
	const DARK = ["#DCF26B", "#F4F4F5", "#71717A", "#F2A65A", "#53B1FD", "#F97066", "#B692F6", "#8FAE2A"];

	const palette = () =>
		(document.documentElement.getAttribute("data-theme") === "dark" ? DARK : LIGHT).slice();

	class TofiChart extends Base {
		constructor(parent, options = {}) {
			// widgets sometimes pass placeholders like [[]] or [""]; only real colours count
			const own = (options.colors || []).filter((c) => typeof c === "string" && c.trim());
			// heatmaps need shades of one colour, so they keep Frappe's own
			if (!own.length && options.type !== "heatmap") {
				options = Object.assign({}, options, { colors: palette() });
			}
			super(parent, options);
		}
	}

	TofiChart.__tofi = true;
	frappe.Chart = TofiChart;
})();
