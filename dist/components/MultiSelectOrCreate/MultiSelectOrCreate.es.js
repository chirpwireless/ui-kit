import { EditIcon as e } from "../../icons/EditIcon/index.es.js";
import { SelectIcon as t } from "../../icons/SelectIcon/index.es.js";
import { TrashIcon as n } from "../../icons/TrashIcon/index.es.js";
import { labelRoom as r } from "../../styles/field.es.js";
import { InputLabel as i } from "../Select/components/InputLabel/index.es.js";
import { Checkbox as ee } from "../Checkbox/Checkbox.es.js";
import { CustomPaper as a } from "./CustomPaper.es.js";
import { CustomPopper as te } from "./CustomPopper.es.js";
import { createElement as ne, useCallback as o, useMemo as s, useRef as c, useState as l } from "react";
import { Autocomplete as re, Box as u, ClickAwayListener as ie, FormControl as ae, IconButton as d, InputAdornment as oe, TextField as f, Typography as se } from "@mui/material";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
import { useTranslation as ce } from "react-i18next";
import { Check as le, Close as ue } from "@mui/icons-material";
// src/components/MultiSelectOrCreate/MultiSelectOrCreate.tsx
var h = ({ tags: h, onTagsChange: g, onCreateTag: _, onUpdateTag: v, onDeleteTag: y, placeholder: de, label: b, disabled: fe = !1, addNewTagPlaceholder: x, enterTagNamePlaceholder: pe, multiple: S = !0 }) => {
	let { t: C } = ce("uiKit"), [me, he] = l(""), [w, T] = l(""), [E, D] = l(null), [O, k] = l(null), [A, j] = l(""), [M, N] = l(null), [P, F] = l(null), [I, L] = l(!1), [R, z] = l(!1), [B, V] = l(""), H = c(null), U = c(null), W = c(null), G = s(() => h.filter((e) => e.selected), [h]), K = o((e) => {
		S ? g(h.map((t) => t.id === e ? {
			...t,
			selected: !t.selected
		} : t)) : (g(h.map((t) => ({
			...t,
			selected: t.id === e
		}))), L(!1));
	}, [
		h,
		g,
		S
	]), q = o((e) => {
		let t = e.trim();
		t && !h.some((e) => e.name.toLowerCase() === t.toLowerCase()) && (_(t), V(""), z(!1));
	}, [h, _]), J = o(() => {
		z(!0), V(""), setTimeout(() => H.current?.focus(), 0);
	}, []), Y = o(() => {
		z(!1), V("");
	}, []), X = o((e, t) => {
		t.stopPropagation(), F(e);
	}, []), ge = o(() => {
		P && (k(P.id), j(P.name), F(null));
	}, [P]), _e = o(() => {
		F(null);
	}, []), Z = o(() => {
		O && A.trim() && v(O, A.trim()), k(null), j("");
	}, [
		O,
		A,
		v
	]), Q = o(() => {
		k(null), j("");
	}, []), ve = o((e, t) => {
		t.stopPropagation(), N(e);
	}, []), ye = o(() => {
		M && (y(M.id), N(null));
	}, [M, y]), be = o(() => {
		N(null);
	}, []), xe = o(() => L(!0), []), Se = o((e, t, n) => {
		n !== "reset" && he(t);
	}, []), Ce = o((e, t, n) => {
		if (n === "clear") g(h.map((e) => ({
			...e,
			selected: !1
		})));
		else if (n === "selectOption" || n === "removeOption") {
			if (S) {
				let e = new Set(t.map((e) => e.id));
				g(h.map((t) => ({
					...t,
					selected: e.has(t.id)
				})));
			} else {
				let e = t;
				g(h.map((t) => ({
					...t,
					selected: e ? t.id === e.id : !1
				}))), n === "selectOption" && L(!1);
			}
		}
	}, [
		h,
		g,
		S
	]), we = o((e) => e, []), Te = o((e) => e.name, []), Ee = o((e, t) => e.id === t.id, []), $ = c({
		searchValue: w,
		setSearchValue: T,
		isAddingNewTag: R,
		newTagValue: B,
		setNewTagValue: V,
		handleStartAddNewTag: J,
		handleCreateTag: q,
		handleCancelAddNewTag: Y,
		searchPlaceholder: C("Search"),
		addNewTagPlaceholder: x || C("Enter tag name here to add new tag..."),
		enterTagNamePlaceholder: pe || C("Enter tag name"),
		newTagInputRef: H,
		searchInputRef: U,
		dropdownRef: W,
		deleteConfirmTag: M,
		handleConfirmDelete: ye,
		handleCancelDelete: be,
		deleteTitle: C("Are you sure you want to delete \"{{name}}\" tag?"),
		deleteSubtitle: C("After you delete this tag, the devices it's assigned to will no longer use it."),
		cancelText: C("Cancel"),
		confirmDeleteText: C("Yes, delete"),
		editConfirmTag: P,
		handleConfirmStartEdit: ge,
		handleCancelStartEdit: _e,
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
		addNewTagPlaceholder: x || C("Enter tag name here to add new tag..."),
		enterTagNamePlaceholder: pe || C("Enter tag name"),
		newTagInputRef: H,
		searchInputRef: U,
		dropdownRef: W,
		deleteConfirmTag: M,
		handleConfirmDelete: ye,
		handleCancelDelete: be,
		deleteTitle: C("Are you sure you want to delete \"{{name}}\" tag?"),
		deleteSubtitle: C("After you delete this tag, the devices it's assigned to will no longer use it."),
		cancelText: C("Cancel"),
		confirmDeleteText: C("Yes, delete"),
		editConfirmTag: P,
		handleConfirmStartEdit: ge,
		handleCancelStartEdit: _e,
		editTitle: C("Are you sure you want to edit \"{{name}}\" tag?", { defaultValue: "Are you sure you want to edit \"{{name}}\" tag?" }),
		editSubtitle: C("After you edit this tag, the devices it is assigned to will use the updated name.", { defaultValue: "After you edit this tag, the devices it is assigned to will use the updated name." }),
		confirmEditText: C("Yes, edit", { defaultValue: "Yes, edit" })
	};
	let De = s(() => (e) => {
		let t = $.current;
		return /* @__PURE__ */ p(a, {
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
	}, []), Oe = o((e, t) => {
		if (t === "blur") {
			let t = e.relatedTarget;
			if (W.current && W.current.contains(t)) return;
		}
		t !== "toggleInput" && (L(!1), T(""));
	}, []), ke = o((t, r) => {
		if (w.trim() && !r.name.toLowerCase().includes(w.toLowerCase())) return null;
		let i = O === r.id, a = E === r.id;
		return i ? /* @__PURE__ */ p(u, {
			component: "li",
			sx: {
				display: "flex",
				alignItems: "center",
				gap: 1,
				p: 1,
				width: "100%"
			},
			children: /* @__PURE__ */ p(ie, {
				onClickAway: Z,
				children: /* @__PURE__ */ p(u, {
					sx: { flex: 1 },
					children: /* @__PURE__ */ p(f, {
						size: "small",
						value: A,
						onChange: (e) => j(e.target.value),
						onKeyDown: (e) => {
							e.key === "Enter" ? (e.preventDefault(), Z()) : e.key === "Escape" && Q();
						},
						autoFocus: !0,
						fullWidth: !0,
						onClick: (e) => e.stopPropagation(),
						slotProps: { input: { endAdornment: /* @__PURE__ */ m(oe, {
							position: "end",
							children: [/* @__PURE__ */ p(d, {
								size: "small",
								onClick: (e) => {
									e.stopPropagation(), Z();
								},
								children: /* @__PURE__ */ p(le, { fontSize: "small" })
							}), /* @__PURE__ */ p(d, {
								size: "small",
								onClick: (e) => {
									e.stopPropagation(), Q();
								},
								children: /* @__PURE__ */ p(ue, { fontSize: "small" })
							})]
						}) } }
					})
				})
			})
		}, r.id) : /* @__PURE__ */ ne(u, {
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
		}, /* @__PURE__ */ m(u, {
			sx: {
				display: "flex",
				alignItems: "center",
				gap: 1,
				flex: 1
			},
			onClick: (e) => {
				e.stopPropagation(), K(r.id);
			},
			children: [/* @__PURE__ */ p(ee, { checked: r.selected }), /* @__PURE__ */ p(se, {
				variant: "body2",
				children: r.name
			})]
		}), a && /* @__PURE__ */ m(u, {
			sx: {
				display: "flex",
				gap: .5,
				flexShrink: 0
			},
			children: [/* @__PURE__ */ p(d, {
				size: "small",
				onClick: (e) => {
					e.stopPropagation(), e.preventDefault(), X(r, e);
				},
				children: /* @__PURE__ */ p(e, {})
			}), /* @__PURE__ */ p(d, {
				size: "small",
				onClick: (e) => {
					e.stopPropagation(), e.preventDefault(), ve(r, e);
				},
				children: /* @__PURE__ */ p(n, {})
			})]
		}));
	}, [
		w,
		O,
		E,
		Z,
		A,
		Q,
		D,
		K,
		X,
		ve
	]), Ae = o(() => {
		I && (L(!1), T(""), z(!1), V(""));
	}, [I]);
	return /* @__PURE__ */ p(ie, {
		onClickAway: Ae,
		children: /* @__PURE__ */ m(ae, {
			fullWidth: !0,
			children: [b ? /* @__PURE__ */ p(i, { label: b }) : null, /* @__PURE__ */ p(re, {
				multiple: S,
				open: I,
				onOpen: xe,
				onClose: Oe,
				disabled: fe,
				options: h,
				value: S ? G : G[0] || null,
				inputValue: me,
				onInputChange: Se,
				onChange: Ce,
				getOptionLabel: Te,
				isOptionEqualToValue: Ee,
				disableCloseOnSelect: S,
				filterOptions: we,
				autoHighlight: !1,
				disableListWrap: !0,
				renderInput: (e) => {
					let t = G.map((e) => e.name).join(", ");
					return /* @__PURE__ */ p(f, {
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
				renderOption: ke,
				popupIcon: /* @__PURE__ */ p(t, {}),
				sx: {
					marginTop: b ? r(!0) : 0,
					"& .MuiOutlinedInput-root": {
						bgcolor: "neutral.grey1",
						borderRadius: "8px",
						height: "36px",
						minHeight: "36px",
						border: "1px solid",
						borderColor: "borders.primary",
						"&:hover": { borderColor: "primaryColors.accent" },
						"&.Mui-focused": { borderColor: "primaryColors.accent" }
					},
					"& .MuiInputBase-root": {
						padding: "0 !important",
						paddingRight: "40px !important"
					},
					"& .MuiAutocomplete-option": {
						padding: "0 !important",
						"&[aria-selected=\"true\"]": { bgcolor: "transparent !important" },
						"&.Mui-focused": { bgcolor: "transparent !important" }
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
					paper: De,
					popper: te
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
export { h as MultiSelectOrCreate };
