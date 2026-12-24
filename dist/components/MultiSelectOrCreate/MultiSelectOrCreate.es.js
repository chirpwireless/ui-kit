import { EditIcon as e } from "../../icons/EditIcon/index.es.js";
import { SelectIcon as t } from "../../icons/SelectIcon/index.es.js";
import { TrashIcon as n } from "../../icons/TrashIcon/index.es.js";
import { FIELD_LABEL_ROOM as r, disabledField as i } from "../../styles/field.es.js";
import { InputLabel as a } from "../Select/components/InputLabel/index.es.js";
import { Checkbox as ee } from "../Checkbox/Checkbox.es.js";
import { CustomPaper as te } from "./CustomPaper.es.js";
import { CustomPopper as ne } from "./CustomPopper.es.js";
import { createElement as re, useCallback as o, useMemo as s, useRef as c, useState as l } from "react";
import { Autocomplete as ie, Box as u, ClickAwayListener as d, FormControl as ae, IconButton as f, InputAdornment as oe, TextField as p, Typography as se } from "@mui/material";
import { jsx as m, jsxs as h } from "react/jsx-runtime";
import { useTranslation as ce } from "react-i18next";
import { Check as le, Close as ue } from "@mui/icons-material";
// src/components/MultiSelectOrCreate/MultiSelectOrCreate.tsx
var g = ({ tags: g, onTagsChange: _, onCreateTag: v, onUpdateTag: y, onDeleteTag: b, placeholder: de, label: x, disabled: fe = !1, addNewTagPlaceholder: pe, enterTagNamePlaceholder: me, multiple: S = !0 }) => {
	let { t: C } = ce("uiKit"), [he, ge] = l(""), [w, T] = l(""), [E, D] = l(null), [O, k] = l(null), [A, j] = l(""), [M, N] = l(null), [P, F] = l(null), [I, L] = l(!1), [R, z] = l(!1), [B, V] = l(""), H = c(null), U = c(null), W = c(null), G = s(() => g.filter((e) => e.selected), [g]), K = o((e) => {
		S ? _(g.map((t) => t.id === e ? {
			...t,
			selected: !t.selected
		} : t)) : (_(g.map((t) => ({
			...t,
			selected: t.id === e
		}))), L(!1));
	}, [
		g,
		_,
		S
	]), q = o((e) => {
		let t = e.trim();
		t && !g.some((e) => e.name.toLowerCase() === t.toLowerCase()) && (v(t), V(""), z(!1));
	}, [g, v]), J = o(() => {
		z(!0), V(""), setTimeout(() => H.current?.focus(), 0);
	}, []), Y = o(() => {
		z(!1), V("");
	}, []), _e = o((e, t) => {
		t.stopPropagation(), F(e);
	}, []), ve = o(() => {
		P && (k(P.id), j(P.name), F(null));
	}, [P]), ye = o(() => {
		F(null);
	}, []), X = o(() => {
		O && A.trim() && y(O, A.trim()), k(null), j("");
	}, [
		O,
		A,
		y
	]), Z = o(() => {
		k(null), j("");
	}, []), be = o((e, t) => {
		t.stopPropagation(), N(e);
	}, []), xe = o(() => {
		M && (b(M.id), N(null));
	}, [M, b]), Q = o(() => {
		N(null);
	}, []), Se = o(() => L(!0), []), Ce = o((e, t, n) => {
		n !== "reset" && ge(t);
	}, []), we = o((e, t, n) => {
		if (n === "clear") _(g.map((e) => ({
			...e,
			selected: !1
		})));
		else if (n === "selectOption" || n === "removeOption") {
			if (S) {
				let e = new Set(t.map((e) => e.id));
				_(g.map((t) => ({
					...t,
					selected: e.has(t.id)
				})));
			} else {
				let e = t;
				_(g.map((t) => ({
					...t,
					selected: e ? t.id === e.id : !1
				}))), n === "selectOption" && L(!1);
			}
		}
	}, [
		g,
		_,
		S
	]), Te = o((e) => e, []), Ee = o((e) => e.name, []), De = o((e, t) => e.id === t.id, []), $ = c({
		searchValue: w,
		setSearchValue: T,
		isAddingNewTag: R,
		newTagValue: B,
		setNewTagValue: V,
		handleStartAddNewTag: J,
		handleCreateTag: q,
		handleCancelAddNewTag: Y,
		searchPlaceholder: C("Search"),
		addNewTagPlaceholder: pe || C("Enter tag name here to add new tag..."),
		enterTagNamePlaceholder: me || C("Enter tag name"),
		newTagInputRef: H,
		searchInputRef: U,
		dropdownRef: W,
		deleteConfirmTag: M,
		handleConfirmDelete: xe,
		handleCancelDelete: Q,
		deleteTitle: C("Are you sure you want to delete \"{{name}}\" tag?"),
		deleteSubtitle: C("After you delete this tag, the devices it's assigned to will no longer use it."),
		cancelText: C("Cancel"),
		confirmDeleteText: C("Yes, delete"),
		editConfirmTag: P,
		handleConfirmStartEdit: ve,
		handleCancelStartEdit: ye,
		editTitle: C("Are you sure you want to edit \"{{name}}\" tag?", { defaultValue: "Are you sure you want to edit \"{{name}}\" tag?" }),
		editSubtitle: C("After you edit this tag, the devices it is assigned to will use the updated name.", { defaultValue: "After you edit this tag, the devices it is assigned to will use the updated name." }),
		confirmEditText: C("Yes, edit", { defaultValue: "Yes, edit" })
	});
	$.current = {
		searchValue: w,
		setSearchValue: T,
		isAddingNewTag: R,
		newTagValue: B,
		setNewTagValue: V,
		handleStartAddNewTag: J,
		handleCreateTag: q,
		handleCancelAddNewTag: Y,
		searchPlaceholder: C("Search"),
		addNewTagPlaceholder: pe || C("Enter tag name here to add new tag..."),
		enterTagNamePlaceholder: me || C("Enter tag name"),
		newTagInputRef: H,
		searchInputRef: U,
		dropdownRef: W,
		deleteConfirmTag: M,
		handleConfirmDelete: xe,
		handleCancelDelete: Q,
		deleteTitle: C("Are you sure you want to delete \"{{name}}\" tag?"),
		deleteSubtitle: C("After you delete this tag, the devices it's assigned to will no longer use it."),
		cancelText: C("Cancel"),
		confirmDeleteText: C("Yes, delete"),
		editConfirmTag: P,
		handleConfirmStartEdit: ve,
		handleCancelStartEdit: ye,
		editTitle: C("Are you sure you want to edit \"{{name}}\" tag?", { defaultValue: "Are you sure you want to edit \"{{name}}\" tag?" }),
		editSubtitle: C("After you edit this tag, the devices it is assigned to will use the updated name.", { defaultValue: "After you edit this tag, the devices it is assigned to will use the updated name." }),
		confirmEditText: C("Yes, edit", { defaultValue: "Yes, edit" })
	};
	let Oe = s(() => (e) => {
		let t = $.current;
		return /* @__PURE__ */ m(te, {
			...e,
			searchValue: t.searchValue,
			onSearchChange: t.setSearchValue,
			searchPlaceholder: t.searchPlaceholder,
			isAddingNewTag: t.isAddingNewTag,
			newTagValue: t.newTagValue,
			onNewTagValueChange: t.setNewTagValue,
			onStartAddNewTag: t.handleStartAddNewTag,
			onCreateTag: t.handleCreateTag,
			onCancelAddNewTag: t.handleCancelAddNewTag,
			addNewTagPlaceholder: t.addNewTagPlaceholder,
			enterTagNamePlaceholder: t.enterTagNamePlaceholder,
			newTagInputRef: t.newTagInputRef,
			searchInputRef: t.searchInputRef,
			dropdownRef: t.dropdownRef,
			deleteConfirmTag: t.deleteConfirmTag,
			onConfirmDelete: t.handleConfirmDelete,
			onCancelDelete: t.handleCancelDelete,
			deleteTitle: t.deleteTitle,
			deleteSubtitle: t.deleteSubtitle,
			cancelText: t.cancelText,
			confirmDeleteText: t.confirmDeleteText,
			editConfirmTag: t.editConfirmTag,
			onConfirmStartEdit: t.handleConfirmStartEdit,
			onCancelStartEdit: t.handleCancelStartEdit,
			editTitle: t.editTitle,
			editSubtitle: t.editSubtitle,
			confirmEditText: t.confirmEditText
		});
	}, []), ke = o((e, t) => {
		if (t === "blur") {
			let t = e.relatedTarget;
			if (W.current && W.current.contains(t)) return;
		}
		t !== "toggleInput" && (L(!1), T(""));
	}, []), Ae = o((t, r) => {
		if (w.trim() && !r.name.toLowerCase().includes(w.toLowerCase())) return null;
		let i = O === r.id, a = E === r.id;
		return i ? /* @__PURE__ */ m(u, {
			component: "li",
			sx: {
				display: "flex",
				alignItems: "center",
				gap: 1,
				p: 1,
				width: "100%"
			},
			children: /* @__PURE__ */ m(d, {
				onClickAway: X,
				children: /* @__PURE__ */ m(u, {
					sx: { flex: 1 },
					children: /* @__PURE__ */ m(p, {
						size: "small",
						value: A,
						onChange: (e) => j(e.target.value),
						onKeyDown: (e) => {
							e.key === "Enter" ? (e.preventDefault(), X()) : e.key === "Escape" && Z();
						},
						autoFocus: !0,
						fullWidth: !0,
						onClick: (e) => e.stopPropagation(),
						slotProps: { input: { endAdornment: /* @__PURE__ */ h(oe, {
							position: "end",
							children: [/* @__PURE__ */ m(f, {
								size: "small",
								onClick: (e) => {
									e.stopPropagation(), X();
								},
								children: /* @__PURE__ */ m(le, { fontSize: "small" })
							}), /* @__PURE__ */ m(f, {
								size: "small",
								onClick: (e) => {
									e.stopPropagation(), Z();
								},
								children: /* @__PURE__ */ m(ue, { fontSize: "small" })
							})]
						}) } }
					})
				})
			})
		}, r.id) : /* @__PURE__ */ re(u, {
			component: "li",
			...t,
			key: r.id,
			onMouseEnter: () => D(r.id),
			onMouseLeave: () => D(null),
			sx: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				cursor: "pointer",
				width: "100%",
				"&.MuiAutocomplete-option": { paddingBlock: 0 }
			}
		}, /* @__PURE__ */ h(u, {
			sx: {
				display: "flex",
				alignItems: "center",
				gap: 1,
				flex: 1
			},
			onClick: (e) => {
				e.stopPropagation(), K(r.id);
			},
			children: [/* @__PURE__ */ m(ee, { checked: r.selected }), /* @__PURE__ */ m(se, {
				variant: "body2",
				children: r.name
			})]
		}), a && /* @__PURE__ */ h(u, {
			sx: {
				display: "flex",
				gap: .5,
				flexShrink: 0
			},
			children: [/* @__PURE__ */ m(f, {
				size: "small",
				onClick: (e) => {
					e.stopPropagation(), e.preventDefault(), _e(r, e);
				},
				children: /* @__PURE__ */ m(e, {})
			}), /* @__PURE__ */ m(f, {
				size: "small",
				onClick: (e) => {
					e.stopPropagation(), e.preventDefault(), be(r, e);
				},
				children: /* @__PURE__ */ m(n, {})
			})]
		}));
	}, [
		w,
		O,
		E,
		X,
		A,
		Z,
		D,
		K,
		_e,
		be
	]), je = o(() => {
		I && (L(!1), T(""), z(!1), V(""));
	}, [I]);
	return /* @__PURE__ */ m(d, {
		onClickAway: je,
		children: /* @__PURE__ */ h(ae, {
			fullWidth: !0,
			children: [x ? /* @__PURE__ */ m(a, { label: x }) : null, /* @__PURE__ */ m(ie, {
				multiple: S,
				open: I,
				onOpen: Se,
				onClose: ke,
				disabled: fe,
				options: g,
				value: S ? G : G[0] || null,
				inputValue: he,
				onInputChange: Ce,
				onChange: we,
				getOptionLabel: Ee,
				isOptionEqualToValue: De,
				disableCloseOnSelect: S,
				filterOptions: Te,
				autoHighlight: !1,
				disableListWrap: !0,
				renderInput: (e) => {
					let t = G.map((e) => e.name).join(", ");
					return /* @__PURE__ */ m(p, {
						...e,
						placeholder: t || de || C("Select tags"),
						slotProps: {
							...e.slotProps,
							input: {
								...e.slotProps.input,
								startAdornment: null
							},
							htmlInput: {
								...e.slotProps.htmlInput,
								value: t || e.slotProps.htmlInput?.value || "",
								readOnly: !0
							}
						}
					});
				},
				renderValue: () => null,
				renderOption: Ae,
				popupIcon: /* @__PURE__ */ m(t, {}),
				sx: {
					marginTop: x ? r : 0,
					"& .MuiOutlinedInput-root": {
						bgcolor: "neutral.grey1",
						borderRadius: "8px",
						height: "36px",
						minHeight: "36px",
						border: "1px solid",
						borderColor: "borders.primary",
						"&:hover": { borderColor: "primaryColors.accent" },
						"&.Mui-focused": { borderColor: "primaryColors.accent" },
						"&.Mui-disabled": (e) => i(e)
					},
					"& .MuiInputBase-root": {
						padding: "0 !important",
						paddingRight: "40px !important"
					},
					"& .MuiAutocomplete-input": {
						padding: "8px 16px !important",
						fontSize: "14px",
						lineHeight: "20px"
					},
					"& .MuiOutlinedInput-notchedOutline": { border: "none" },
					"& fieldset": { border: "none" },
					"& .MuiAutocomplete-endAdornment": { right: "16px !important" },
					"& .MuiAutocomplete-popupIndicator": {
						marginRight: 0,
						padding: 0,
						color: "neutral.grey5"
					},
					"& .MuiAutocomplete-popupIndicator:hover": { backgroundColor: "transparent" }
				},
				slots: {
					paper: Oe,
					popper: ne
				},
				slotProps: { listbox: { style: {
					scrollBehavior: "auto",
					maxHeight: "300px",
					overflow: "auto"
				} } }
			})]
		})
	});
};
export { g as MultiSelectOrCreate };
