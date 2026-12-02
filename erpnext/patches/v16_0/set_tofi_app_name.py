import frappe

OLD_NAMES = (None, "", "Frappe", "ERPNext")


def execute():
	"""Show the product as Tofi ERP on existing sites, unless the site already uses its own name.

	System Settings names the desk; Website Settings names the sign-in page.
	"""
	for doctype in ("System Settings", "Website Settings"):
		if frappe.db.get_single_value(doctype, "app_name") in OLD_NAMES:
			frappe.db.set_single_value(doctype, "app_name", "Tofi ERP")
