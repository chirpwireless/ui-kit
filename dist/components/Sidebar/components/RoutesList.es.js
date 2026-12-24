import { DropdownIconWrapper as e, LinkText as t, ListChildItem as n, ListItem as r, MenuParentItem as i, SidebarItemBox as a } from "../style.es.js";
import { DropdownIcon as o } from "../../../icons/DropdownIcon/index.es.js";
import { useCallback as s, useMemo as c } from "react";
import { Divider as l, Stack as u, useTheme as d } from "@mui/material";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
// src/components/Sidebar/components/RoutesList.tsx
var h = 20, g = 36, _ = 5, v = {
	width: h,
	height: h,
	flexShrink: 0,
	alignItems: "center",
	justifyContent: "center",
	"& svg": {
		width: h,
		height: h
	}
}, y = (e, t) => e?.length ? e.reduce((e, n) => {
	let r = g + (n.hasDivider ? _ : 0);
	return n.children?.length && t[n.name] && (r += n.children.length * g), e + r;
}, 0) : 0, b = (e) => !!e.children?.length || !e.href, x = (e, t) => !!(t && e.match && e.match.test(t)), S = ({ item: h, activePathname: _, isSidebarCollapsed: S, menuParentIsOpen: C, linkComponent: w, onParentClick: T, onItemClick: E }) => {
	let D = d(), O = s((e, t) => ({
		transition: D.transitions.create("height", {
			easing: D.transitions.easing.sharp,
			duration: D.transitions.duration.enteringScreen
		}),
		height: e ? `${t}px` : 0,
		overflow: "hidden"
	}), [D.transitions]), k = c(() => {
		let e = !!C[h.name];
		if (h.defaultExpanded) return e ? { height: "auto" } : {
			height: 0,
			overflow: "hidden"
		};
		let t = y(h.children, C);
		return O(e, t);
	}, [
		h.children,
		h.name,
		h.defaultExpanded,
		C,
		O
	]), A = (e) => (t) => {
		e.disabled ? t.preventDefault() : (e.onClick?.(), E(e, t));
	};
	return /* @__PURE__ */ m(f, { children: [
		/* @__PURE__ */ p(r, { children: /* @__PURE__ */ p(a, {
			isActive: x(h, _),
			children: !b(h) && h.href ? /* @__PURE__ */ p(w, {
				href: h.href,
				isExternal: h.isExternal,
				isActive: x(h, _),
				disabled: h.disabled,
				onClick: A(h),
				children: /* @__PURE__ */ m(u, {
					direction: "row",
					sx: {
						alignItems: "center",
						minWidth: 0
					},
					children: [/* @__PURE__ */ p(u, {
						sx: v,
						children: h.icon
					}), !S && /* @__PURE__ */ p(t, {
						variant: "body1",
						children: h.name
					})]
				})
			}) : /* @__PURE__ */ m(i, {
				onClick: () => T(h),
				children: [/* @__PURE__ */ m(u, {
					direction: "row",
					sx: {
						alignItems: "center",
						minWidth: 0
					},
					children: [/* @__PURE__ */ p(u, {
						sx: v,
						children: h.icon
					}), !S && /* @__PURE__ */ p(t, {
						variant: "body1",
						children: h.name
					})]
				}), !S && /* @__PURE__ */ p(e, {
					isOpen: !!C[h.name],
					children: /* @__PURE__ */ p(o, {})
				})]
			})
		}) }),
		S ? null : /* @__PURE__ */ p(u, {
			sx: [{
				justifyContent: "flex-start",
				width: "100%"
			}, ...Array.isArray(k) ? k : k ? [k] : []],
			direction: "column",
			children: h.children?.map((r) => !b(r) && r.href ? /* @__PURE__ */ m(u, {
				sx: { width: "100%" },
				children: [/* @__PURE__ */ p(n, { children: /* @__PURE__ */ p(a, {
					isActive: x(r, _),
					children: /* @__PURE__ */ p(w, {
						href: r.href,
						isExternal: r.isExternal,
						isActive: x(r, _),
						disabled: r.disabled,
						onClick: A(r),
						children: /* @__PURE__ */ m(u, {
							direction: "row",
							sx: {
								alignItems: "center",
								minWidth: 0
							},
							children: [r.icon && /* @__PURE__ */ p(u, {
								sx: v,
								children: r.icon
							}), !S && /* @__PURE__ */ p(t, {
								variant: "body1",
								children: r.name
							})]
						})
					})
				}) }), r.hasDivider ? /* @__PURE__ */ p(l, { sx: { marginTop: 1 } }) : null]
			}, r.id ?? r.name) : /* @__PURE__ */ m(u, {
				sx: { width: "100%" },
				children: [/* @__PURE__ */ p(n, { children: /* @__PURE__ */ p(a, { children: /* @__PURE__ */ p(i, {
					onClick: () => T(r),
					children: /* @__PURE__ */ m(u, {
						direction: "row",
						sx: {
							alignItems: "center",
							overflow: "hidden",
							minWidth: 0
						},
						children: [/* @__PURE__ */ p(e, {
							isOpen: !!C[r.name],
							children: /* @__PURE__ */ p(o, {})
						}), !S && /* @__PURE__ */ p(t, {
							variant: "body1",
							sx: { marginLeft: 0 },
							title: r.name,
							children: r.name
						})]
					})
				}) }) }), /* @__PURE__ */ p(u, {
					direction: "column",
					sx: [{
						justifyContent: "flex-start",
						width: "100%"
					}, O(!!C[r.name], (r.children?.length ?? 0) * g)],
					children: r.children?.map((e) => /* @__PURE__ */ p(n, { children: /* @__PURE__ */ p(a, {
						isActive: x(e, _),
						children: /* @__PURE__ */ p(w, {
							href: e.href ?? "#",
							isExternal: e.isExternal,
							isActive: x(e, _),
							disabled: e.disabled,
							onClick: A(e),
							children: /* @__PURE__ */ m(u, {
								direction: "row",
								sx: {
									alignItems: "center",
									paddingLeft: "22px",
									overflow: "hidden",
									minWidth: 0
								},
								children: [e.icon && /* @__PURE__ */ p(u, {
									sx: v,
									children: e.icon
								}), !S && /* @__PURE__ */ p(t, {
									variant: "body1",
									title: e.name,
									children: e.name
								})]
							})
						})
					}) }, e.id ?? e.name))
				})]
			}, r.id ?? r.name))
		}),
		h.appendSlot?.(!!C[h.name])
	] });
};
export { S as RoutesList };
