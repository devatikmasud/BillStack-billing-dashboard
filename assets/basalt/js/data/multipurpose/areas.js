/*! Developed by Atik Masud | Copyright 2026 Atik Masud */
/**
 * The business areas of the Multipurpose menu, each with its pages in menu
 * order. The Explore button on the dashboards (add-ons/area-explore.js)
 * lists them, and the "N pages" a dashboard row shows on hover in the menu
 * counts the same pages.
 *
 * To change an area, edit it here. An area has a label, a
 * Bootstrap Icons class, the page it opens on (entry) and its pages; a page
 * has its file name (in this folder of pages), its menu label, its icon and
 * the menu section it sits in. A dashboard row in the menu names its area
 * with data-basalt-area; keep its "N pages" in step with the list.
 *
 * Exposed as window.Basalt.data.areas: an array of
 *   { label, icon, entry, pages: [{ file, label, icon, section }] }
 */
(() => {
	'use strict';
	const AREAS = [
 {
  "label": "SaaS Billing",
  "icon": "bi-arrow-repeat",
  "entry": "index.html",
  "pages": [
   {
    "file": "subscription-plans.html",
    "label": "Subscription Plans",
    "icon": "bi-stack",
    "section": "Catalog"
   },
   {
    "file": "plan-details.html",
    "label": "Plan Details",
    "icon": "bi-card-list",
    "section": "Catalog"
   },
   {
    "file": "index.html",
    "label": "Subscriptions",
    "icon": "bi-arrow-repeat",
    "section": "Orders & Billing"
   },
   {
    "file": "subscription-details.html",
    "label": "Subscription Details",
    "icon": "bi-card-checklist",
    "section": "Orders & Billing"
   },
   {
    "file": "invoices.html",
    "label": "Invoices",
    "icon": "bi-receipt",
    "section": "Orders & Billing"
   },
   {
    "file": "invoice-details.html",
    "label": "Invoice Details",
    "icon": "bi-receipt",
    "section": "Orders & Billing"
   },
   {
    "file": "new-invoice.html",
    "label": "New Invoice",
    "icon": "bi-file-earmark-plus",
    "section": "Orders & Billing"
   },
   {
    "file": "receipts.html",
    "label": "Receipts",
    "icon": "bi-receipt-cutoff",
    "section": "Orders & Billing"
   },
   {
    "file": "receipt-details.html",
    "label": "Receipt Details",
    "icon": "bi-receipt-cutoff",
    "section": "Orders & Billing"
   },
   {
    "file": "price-tiers.html",
    "label": "Price Tiers",
    "icon": "bi-currency-dollar",
    "section": "Additional Screens"
   }
  ]
 }
];
	const shelf = window.Basalt.data || (window.Basalt.data = {});
	shelf.areas = AREAS;
})();
