import { Checkmark as e } from "../../icons/Checkmark/index.es.js";
import { DropdownIcon as t } from "../../icons/DropdownIcon/index.es.js";
import { LogoutIcon as n } from "../../icons/LogoutIcon/index.es.js";
import { Avatar as r } from "../../ui/Avatar/Avatar.es.js";
import { AlertsIcon as i, AvatarContainer as a, IconButton as o, ItemText as s, Menu as c, MenuHeader as l, MenuItem as u, MenuLabel as d, Name as f, Subtitle as p, UserMenuWrap as m, avatarSx as h } from "./styles.es.js";
import { useMemo as g, useState as _ } from "react";
import { Avatar as v, Box as y, ClickAwayListener as b, Divider as x, Stack as S, Typography as C } from "@mui/material";
import { Fragment as w, jsx as T, jsxs as E } from "react/jsx-runtime";
// src/components/UserMenu/UserMenu.tsx
var D = 165, O = ({ user: O, isMobile: k, isCollapsed: A, avatarLoader: j, menuItems: M = [], organizations: N, currentOrganizationId: P, onSelectOrganization: F, organizationsLabel: I = "My organizations", notificationsSlot: L, bannerSlot: R, onLogout: z, logoutLabel: B = "Log out" }) => {
	let [V, H] = _(null), U = g(() => M.filter((e) => !e.hidden), [M]), W = !!V, G = (e) => {
		e.preventDefault(), H(V ? null : e.currentTarget);
	}, K = () => H(null), q = (e) => {
		e.target?.localName !== "body" && H(null);
	}, J = (e) => {
		F?.(e), H(null);
	}, Y = (e) => {
		H(null), e();
	}, X = () => {
		H(null), z();
	};
	return /* @__PURE__ */ E(w, { children: [R, /* @__PURE__ */ T(b, {
		onClickAway: q,
		children: /* @__PURE__ */ E(y, { children: [k ? /* @__PURE__ */ E(a, { children: [/* @__PURE__ */ T(o, {
			onClick: G,
			children: /* @__PURE__ */ E(S, {
				direction: "row",
				sx: {
					gap: "8px",
					alignItems: "center",
					cursor: "pointer"
				},
				children: [/* @__PURE__ */ T(r, {
					avatar: O.avatar,
					userName: O.name,
					loader: j,
					sx: h(40)
				}), /* @__PURE__ */ T(C, {
					sx: {
						fontSize: "16px",
						lineHeight: "16px"
					},
					children: O.name
				})]
			})
		}), O.subtitle ? /* @__PURE__ */ T(p, { children: O.subtitle }) : null] }) : /* @__PURE__ */ T(a, { children: A ? /* @__PURE__ */ T(S, {
			direction: "row",
			sx: {
				alignItems: "center",
				justifyContent: "center",
				width: "100%"
			},
			children: /* @__PURE__ */ T(r, {
				avatar: O.avatar,
				userName: O.name,
				loader: j,
				sx: h(32)
			})
		}) : /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ E(m, {
			onClick: G,
			children: [/* @__PURE__ */ T(o, { children: /* @__PURE__ */ T(r, {
				avatar: O.avatar,
				userName: O.name,
				loader: j,
				sx: h(32)
			}) }), /* @__PURE__ */ E(S, {
				direction: "column",
				sx: {
					alignItems: "flex-start",
					justifyContent: "center",
					gap: "4px",
					width: "44px",
					flexGrow: 1,
					overflow: "hidden"
				},
				children: [/* @__PURE__ */ T(f, { children: O.name }), O.subtitle ? /* @__PURE__ */ T(p, { children: O.subtitle }) : null]
			})]
		}), L ? /* @__PURE__ */ T(o, {
			className: "notifications",
			children: /* @__PURE__ */ T(i, { children: L })
		}) : null] }) }), W ? /* @__PURE__ */ E(c, {
			anchorEl: V,
			open: !0,
			onClose: K,
			anchorOrigin: {
				vertical: "bottom",
				horizontal: "left"
			},
			transformOrigin: {
				vertical: "top",
				horizontal: "left"
			},
			children: [
				/* @__PURE__ */ T(l, {
					hasAvatar: !0,
					children: /* @__PURE__ */ E(S, {
						direction: "row",
						sx: {
							width: "100%",
							justifyContent: "space-between",
							alignItems: "center"
						},
						children: [/* @__PURE__ */ T(o, {
							onClick: G,
							sx: {
								maxWidth: "none",
								flex: 1,
								minWidth: 0
							},
							children: /* @__PURE__ */ E(S, {
								direction: "row",
								sx: {
									gap: "8px",
									alignItems: "center",
									cursor: "pointer",
									minWidth: 0
								},
								children: [/* @__PURE__ */ T(r, {
									sx: h(40),
									avatar: O.avatar,
									userName: O.name,
									loader: j
								}), /* @__PURE__ */ E(S, {
									direction: "column",
									sx: {
										minWidth: 0,
										gap: "4px"
									},
									children: [/* @__PURE__ */ T(f, { children: O.name }), O.email ? /* @__PURE__ */ T(p, {
										title: O.email,
										children: O.email
									}) : null]
								})]
							})
						}), /* @__PURE__ */ T(S, {
							onClick: K,
							sx: {
								width: 20,
								height: 20,
								alignItems: "center",
								justifyContent: "center"
							},
							children: /* @__PURE__ */ T(t, {})
						})]
					})
				}),
				U.map((e) => /* @__PURE__ */ T(u, {
					onClick: () => Y(e.onClick),
					children: /* @__PURE__ */ E(S, {
						direction: "row",
						sx: {
							alignItems: "center",
							gap: 2
						},
						children: [e.icon ? /* @__PURE__ */ T(S, {
							sx: {
								width: 20,
								height: 20,
								alignItems: "center",
								flexShrink: 0
							},
							children: e.icon
						}) : null, /* @__PURE__ */ T(s, { children: e.label })]
					})
				}, e.id)),
				N && N.length > 0 ? [
					/* @__PURE__ */ T(x, {}, "org-divider"),
					/* @__PURE__ */ T(d, { children: I }, "org-label"),
					...N.map((t) => {
						let n = P === t.id;
						return /* @__PURE__ */ T(u, {
							isCurrent: n,
							hasAvatar: !0,
							onClick: () => J(t.id),
							children: /* @__PURE__ */ E(S, {
								direction: "row",
								sx: {
									alignItems: "center",
									justifyContent: "space-between",
									width: "100%"
								},
								children: [/* @__PURE__ */ E(S, {
									direction: "row",
									sx: {
										alignItems: "center",
										gap: 2,
										minWidth: 0,
										flexGrow: 1
									},
									children: [
										/* @__PURE__ */ T(v, {
											sx: h(24),
											children: t.name?.[0] ?? ""
										}),
										/* @__PURE__ */ T(s, {
											title: t.name,
											sx: {
												minWidth: 0,
												maxWidth: D,
												overflow: "hidden",
												textOverflow: "ellipsis",
												whiteSpace: "nowrap"
											},
											children: t.name
										}),
										t.badge ? /* @__PURE__ */ T(y, {
											sx: {
												flexShrink: 0,
												display: "flex"
											},
											children: t.badge
										}) : null
									]
								}), n ? /* @__PURE__ */ T(S, {
									sx: {
										color: "primaryColors.accent",
										width: 24,
										height: 24,
										alignItems: "center",
										justifyContent: "center",
										flexShrink: 0
									},
									children: /* @__PURE__ */ T(e, {})
								}) : null]
							})
						}, t.id);
					})
				] : null,
				/* @__PURE__ */ T(x, {}),
				/* @__PURE__ */ T(u, {
					onClick: X,
					children: /* @__PURE__ */ E(S, {
						direction: "row",
						sx: {
							alignItems: "center",
							gap: 2
						},
						children: [/* @__PURE__ */ T(S, {
							sx: {
								width: 20,
								height: 20,
								alignItems: "center"
							},
							children: /* @__PURE__ */ T(n, {})
						}), /* @__PURE__ */ T(s, { children: B })]
					})
				})
			]
		}) : null] })
	})] });
};
export { O as UserMenu };
