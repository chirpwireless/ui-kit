import { Checkmark as e } from "../../icons/Checkmark/index.es.js";
import { DropdownIcon as t } from "../../icons/DropdownIcon/index.es.js";
import { LogoutIcon as n } from "../../icons/LogoutIcon/index.es.js";
import { Avatar as r } from "../../ui/Avatar/Avatar.es.js";
import { AlertsIcon as i, AvatarContainer as a, IconButton as o, ItemText as s, Menu as c, MenuHeader as l, MenuItem as u, MenuLabel as d, Name as f, Root as p, Subtitle as m, UserMenuWrap as h, avatarSx as g } from "./styles.es.js";
import { useMemo as _, useState as v } from "react";
import { Avatar as y, Box as b, ClickAwayListener as x, Divider as S, Stack as C, Typography as w } from "@mui/material";
import { Fragment as T, jsx as E, jsxs as D } from "react/jsx-runtime";
// src/components/UserMenu/UserMenu.tsx
var O = 165, k = ({ user: k, isMobile: A, isCollapsed: j, avatarLoader: M, menuItems: N = [], organizations: P, currentOrganizationId: F, onSelectOrganization: I, organizationsLabel: L = "My organizations", notificationsSlot: R, bannerSlot: z, onLogout: B, logoutLabel: V = "Log out" }) => {
	let [H, U] = v(null), W = _(() => N.filter((e) => !e.hidden), [N]), G = !!H, K = (e) => {
		e.preventDefault(), U(H ? null : e.currentTarget);
	}, q = () => U(null), J = (e) => {
		e.target?.localName !== "body" && U(null);
	}, Y = (e) => {
		I?.(e), U(null);
	}, X = (e) => {
		U(null), e();
	}, Z = () => {
		U(null), B();
	};
	return /* @__PURE__ */ D(T, { children: [z, /* @__PURE__ */ E(x, {
		onClickAway: J,
		children: /* @__PURE__ */ D(p, { children: [A ? /* @__PURE__ */ D(a, { children: [/* @__PURE__ */ E(o, {
			className: "person",
			onClick: K,
			children: /* @__PURE__ */ D(C, {
				direction: "row",
				sx: {
					gap: "8px",
					alignItems: "center",
					cursor: "pointer",
					minWidth: 0
				},
				children: [/* @__PURE__ */ E(r, {
					avatar: k.avatar,
					userName: k.name,
					loader: M,
					sx: g(40)
				}), /* @__PURE__ */ E(w, {
					sx: {
						fontSize: "16px",
						lineHeight: "16px"
					},
					children: k.name
				})]
			})
		}), k.subtitle ? /* @__PURE__ */ E(m, { children: k.subtitle }) : null] }) : /* @__PURE__ */ E(a, { children: j ? /* @__PURE__ */ E(C, {
			direction: "row",
			sx: {
				alignItems: "center",
				justifyContent: "center",
				width: "100%"
			},
			children: /* @__PURE__ */ E(r, {
				avatar: k.avatar,
				userName: k.name,
				loader: M,
				sx: g(32)
			})
		}) : /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ D(h, {
			onClick: K,
			children: [/* @__PURE__ */ E(o, { children: /* @__PURE__ */ E(r, {
				avatar: k.avatar,
				userName: k.name,
				loader: M,
				sx: g(32)
			}) }), /* @__PURE__ */ D(C, {
				direction: "column",
				sx: {
					alignItems: "flex-start",
					justifyContent: "center",
					gap: "4px",
					width: "44px",
					flexGrow: 1,
					overflow: "hidden"
				},
				children: [/* @__PURE__ */ E(f, { children: k.name }), k.subtitle ? /* @__PURE__ */ E(m, { children: k.subtitle }) : null]
			})]
		}), R ? /* @__PURE__ */ E(o, {
			className: "notifications",
			children: /* @__PURE__ */ E(i, { children: R })
		}) : null] }) }), G ? /* @__PURE__ */ D(c, {
			anchorEl: H,
			open: !0,
			onClose: q,
			anchorOrigin: {
				vertical: "bottom",
				horizontal: "left"
			},
			transformOrigin: {
				vertical: "top",
				horizontal: "left"
			},
			children: [
				/* @__PURE__ */ E(l, {
					hasAvatar: !0,
					children: /* @__PURE__ */ D(C, {
						direction: "row",
						sx: {
							width: "100%",
							justifyContent: "space-between",
							alignItems: "center"
						},
						children: [/* @__PURE__ */ E(o, {
							onClick: K,
							sx: {
								flex: 1,
								minWidth: 0
							},
							children: /* @__PURE__ */ D(C, {
								direction: "row",
								sx: {
									gap: "8px",
									alignItems: "center",
									cursor: "pointer",
									minWidth: 0
								},
								children: [/* @__PURE__ */ E(r, {
									sx: g(40),
									avatar: k.avatar,
									userName: k.name,
									loader: M
								}), /* @__PURE__ */ D(C, {
									direction: "column",
									sx: {
										minWidth: 0,
										gap: "4px"
									},
									children: [/* @__PURE__ */ E(f, { children: k.name }), k.email ? /* @__PURE__ */ E(m, {
										title: k.email,
										children: k.email
									}) : null]
								})]
							})
						}), /* @__PURE__ */ E(C, {
							onClick: q,
							sx: {
								width: 20,
								height: 20,
								alignItems: "center",
								justifyContent: "center"
							},
							children: /* @__PURE__ */ E(t, {})
						})]
					})
				}),
				W.map((e) => /* @__PURE__ */ E(u, {
					onClick: () => X(e.onClick),
					children: /* @__PURE__ */ D(C, {
						direction: "row",
						sx: {
							alignItems: "center",
							gap: 2
						},
						children: [e.icon ? /* @__PURE__ */ E(C, {
							sx: {
								width: 20,
								height: 20,
								alignItems: "center",
								flexShrink: 0
							},
							children: e.icon
						}) : null, /* @__PURE__ */ E(s, { children: e.label })]
					})
				}, e.id)),
				P && P.length > 0 ? [
					/* @__PURE__ */ E(S, {}, "org-divider"),
					/* @__PURE__ */ E(d, { children: L }, "org-label"),
					...P.map((t) => {
						let n = F === t.id;
						return /* @__PURE__ */ E(u, {
							isCurrent: n,
							hasAvatar: !0,
							onClick: () => Y(t.id),
							children: /* @__PURE__ */ D(C, {
								direction: "row",
								sx: {
									alignItems: "center",
									justifyContent: "space-between",
									width: "100%"
								},
								children: [/* @__PURE__ */ D(C, {
									direction: "row",
									sx: {
										alignItems: "center",
										gap: 2,
										minWidth: 0,
										flexGrow: 1
									},
									children: [
										/* @__PURE__ */ E(y, {
											sx: g(24),
											children: t.name?.[0] ?? ""
										}),
										/* @__PURE__ */ E(s, {
											title: t.name,
											sx: {
												minWidth: 0,
												maxWidth: O,
												overflow: "hidden",
												textOverflow: "ellipsis",
												whiteSpace: "nowrap"
											},
											children: t.name
										}),
										t.badge ? /* @__PURE__ */ E(b, {
											sx: {
												flexShrink: 0,
												display: "flex"
											},
											children: t.badge
										}) : null
									]
								}), n ? /* @__PURE__ */ E(C, {
									sx: {
										color: "primaryColors.accent",
										width: 24,
										height: 24,
										alignItems: "center",
										justifyContent: "center",
										flexShrink: 0
									},
									children: /* @__PURE__ */ E(e, {})
								}) : null]
							})
						}, t.id);
					})
				] : null,
				/* @__PURE__ */ E(S, {}),
				/* @__PURE__ */ E(u, {
					onClick: Z,
					children: /* @__PURE__ */ D(C, {
						direction: "row",
						sx: {
							alignItems: "center",
							gap: 2
						},
						children: [/* @__PURE__ */ E(C, {
							sx: {
								width: 20,
								height: 20,
								alignItems: "center"
							},
							children: /* @__PURE__ */ E(n, {})
						}), /* @__PURE__ */ E(s, { children: V })]
					})
				})
			]
		}) : null] })
	})] });
};
export { k as UserMenu };
