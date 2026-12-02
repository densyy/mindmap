import { C as to_array, S as run, _ as attr, a as derived, b as fallback, d as getContext, f as hasContext, g as snapshot, i as bind_props, l as spread_props, n as attr_style, p as setContext, r as attributes, s as ensure_array_like, t as attr_class, u as stringify, v as clsx, w as escape_html, y as exclude_from_object } from "./server2.js";
import { t as onDestroy } from "./index-server.js";
import { E as MediaQuery, _ as selectBlocks, a as deselect, d as getNodes, f as getSelectedId, g as selectBlock, l as getEdges, n as canRedo, p as getSelectedIds, r as canUndo } from "./editor.svelte.js";
import { t as Icon } from "./Icon.js";
import { ConnectionLineType, ConnectionMode, MarkerType, PanOnScrollMode, Position, Position as Position$1, SelectionMode, addEdge, adoptUserNodes, calculateNodePosition, createDevWarn, createMarkerIds, errorMessages, evaluateAbsolutePosition, fitViewport, getBezierPath, getConnectionStatus, getEdgePosition, getElementsToRemove, getElevatedEdgeZIndex, getHandlePosition, getInternalNodesBounds, getMarkerId, getNodesBounds, getNodesInside, getOverlappingArea, getSmoothStepPath, getStraightPath, getViewportForBounds, infiniteExtent, initialConnection, isEdgeBase, isEdgeVisible, isMacOs, isNodeBase, isNumeric, isRectObject, mergeAriaLabelConfig, nodeHasDimensions, nodeToRect, panBy, pointToRendererPoint, rendererPointToPoint, snapPosition, updateAbsolutePositions, updateConnectionLookup, updateNodeInternals } from "@xyflow/system";
// node_modules/@lucide/svelte/dist/icons/layout-template.svelte
var __iconData$3 = {
	"name": "layout-template",
	"size": 24,
	"node": [
		["rect", {
			"width": "18",
			"height": "7",
			"x": "3",
			"y": "3",
			"rx": "1"
		}],
		["rect", {
			"width": "9",
			"height": "7",
			"x": "3",
			"y": "14",
			"rx": "1"
		}],
		["rect", {
			"width": "5",
			"height": "7",
			"x": "16",
			"y": "14",
			"rx": "1"
		}]
	]
};
__iconData$3.node;
function Layout_template($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$3 }]));
}
// node_modules/@lucide/svelte/dist/icons/plus.svelte
var __iconData$2 = {
	"name": "plus",
	"size": 24,
	"node": [["path", { "d": "M5 12h14" }], ["path", { "d": "M12 5v14" }]]
};
__iconData$2.node;
function Plus($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$2 }]));
}
// node_modules/@lucide/svelte/dist/icons/redo-2.svelte
var __iconData$1 = {
	"name": "redo-2",
	"size": 24,
	"node": [["path", { "d": "m15 14 5-5-5-5" }], ["path", { "d": "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" }]]
};
__iconData$1.node;
function Redo_2($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData$1 }]));
}
// node_modules/@lucide/svelte/dist/icons/undo-2.svelte
var __iconData = {
	"name": "undo-2",
	"size": 24,
	"node": [["path", { "d": "M9 14 4 9l5-5" }], ["path", { "d": "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" }]]
};
__iconData.node;
function Undo_2($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: __iconData }]));
}
// node_modules/@xyflow/svelte/dist/lib/utils/edges.js
var defaultOnError = createDevWarn("Svelte Flow", "https://svelteflow.dev/");
function addEdge$1(edgeParams, edges, options = {}) {
	return addEdge(edgeParams, edges, {
		...options,
		onError: options.onError ?? defaultOnError
	});
}
// node_modules/@xyflow/svelte/dist/lib/store/context.js
/**
* Creates a type-safe context getter and setter pair.
* Extended from Svelte's official createContext pattern.
* - When called with an error message string, it throws if the context is not set
* - When called without arguments, it returns the context value or undefined
*/
function createContext() {
	const key = {};
	return [(errorMessage) => {
		if (errorMessage && !hasContext(key)) throw new Error(errorMessage);
		return getContext(key);
	}, (context) => setContext(key, context)];
}
var [getNodeIdContext, setNodeIdContext] = createContext();
var [getNodeConnectableContext, setNodeConnectableContext] = createContext();
var [getEdgeIdContext, setEdgeIdContext] = createContext();
// node_modules/@xyflow/svelte/dist/lib/components/Handle/Handle.svelte
function Handle($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { id: handleId = null, type = "source", position = Position.Top, style, class: className, isConnectable: isConnectableProp, isConnectableStart = true, isConnectableEnd = true, isValidConnection, onconnect, ondisconnect, children, $$slots, $$events, ...rest } = $$props;
		const nodeId = getNodeIdContext("Handle must be used within a Custom Node component");
		const isConnectableContext = getNodeConnectableContext("Handle must be used within a Custom Node component");
		let isTarget = derived(() => type === "target");
		let isConnectable = derived(() => isConnectableProp !== void 0 ? isConnectableProp : isConnectableContext.value);
		let store = useStore();
		let ariaLabelConfig = derived(() => store.ariaLabelConfig);
		let $$d = derived(() => {
			if (!store.connection.inProgress) return [
				false,
				false,
				false,
				false,
				null
			];
			const { fromHandle, toHandle, isValid } = store.connection;
			const connectingFrom = fromHandle && fromHandle.nodeId === nodeId && fromHandle.type === type && fromHandle.id === handleId;
			const connectingTo = toHandle && toHandle.nodeId === nodeId && toHandle.type === type && toHandle.id === handleId;
			return [
				true,
				connectingFrom,
				connectingTo,
				store.connectionMode === ConnectionMode.Strict ? fromHandle?.type !== type : nodeId !== fromHandle?.nodeId || handleId !== fromHandle?.id,
				connectingTo && isValid
			];
		}), $$derived_array = derived(() => to_array($$d(), 5)), connectionInProgress = derived(() => $$derived_array()[0]), connectingFrom = derived(() => $$derived_array()[1]), connectingTo = derived(() => $$derived_array()[2]), isPossibleTargetHandle = derived(() => $$derived_array()[3]), valid = derived(() => $$derived_array()[4]);
		$$renderer.push(`<div${attributes({
			"data-handleid": handleId,
			"data-nodeid": nodeId,
			"data-handlepos": position,
			"data-id": `${stringify(store.flowId)}-${stringify(nodeId)}-${stringify(handleId ?? "null")}-${stringify(type)}`,
			class: clsx([
				"svelte-flow__handle",
				`svelte-flow__handle-${position}`,
				store.noDragClass,
				store.noPanClass,
				position,
				className
			]),
			style,
			role: "button",
			"aria-label": ariaLabelConfig()[`handle.ariaLabel`],
			tabindex: "-1",
			...rest
		}, void 0, {
			valid,
			connectingto: connectingTo(),
			connectingfrom: connectingFrom(),
			source: !isTarget(),
			target: isTarget(),
			connectablestart: isConnectableStart,
			connectableend: isConnectableEnd,
			connectable: isConnectable(),
			connectionindicator: isConnectable() && (!connectionInProgress() || isPossibleTargetHandle()) && (connectionInProgress() || store.clickConnectStartHandle ? isConnectableEnd : isConnectableStart)
		})}>`);
		children?.($$renderer);
		$$renderer.push(`<!----></div>`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/nodes/DefaultNode.svelte
function DefaultNode($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data, targetPosition = Position.Top, sourcePosition = Position.Bottom } = $$props;
		Handle($$renderer, {
			type: "target",
			position: targetPosition
		});
		$$renderer.push(`<!----> ${escape_html(data?.label)} `);
		Handle($$renderer, {
			type: "source",
			position: sourcePosition
		});
		$$renderer.push(`<!---->`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/nodes/InputNode.svelte
function InputNode($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data = { label: "Node" }, sourcePosition = Position.Bottom } = $$props;
		$$renderer.push(`<!---->${escape_html(data?.label)} `);
		Handle($$renderer, {
			type: "source",
			position: sourcePosition
		});
		$$renderer.push(`<!---->`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/nodes/OutputNode.svelte
function OutputNode($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data = { label: "Node" }, targetPosition = Position.Top } = $$props;
		$$renderer.push(`<!---->${escape_html(data?.label)} `);
		Handle($$renderer, {
			type: "target",
			position: targetPosition
		});
		$$renderer.push(`<!---->`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/nodes/GroupNode.svelte
function GroupNode($$renderer, $$props) {
	let {} = $$props;
}
// node_modules/@xyflow/svelte/dist/lib/actions/portal/utils.svelte.js
function hideOnSSR() {
	let hide = typeof window === "undefined";
	if (hide) {}
	return { get value() {
		return hide;
	} };
}
// node_modules/@xyflow/svelte/dist/lib/utils/index.js
/**
* Test whether an object is usable as a Node
* @public
* @remarks In TypeScript this is a type guard that will narrow the type of whatever you pass in to Node if it returns true
* @param element - The element to test
* @returns A boolean indicating whether the element is an Node
*/
var isNode = (element) => isNodeBase(element);
/**
* Test whether an object is usable as an Edge
* @public
* @remarks In TypeScript this is a type guard that will narrow the type of whatever you pass in to Edge if it returns true
* @param element - The element to test
* @returns A boolean indicating whether the element is an Edge
*/
var isEdge = (element) => isEdgeBase(element);
function toPxString(value) {
	return value === void 0 ? void 0 : `${value}px`;
}
// node_modules/@xyflow/svelte/dist/lib/components/EdgeLabel/EdgeLabel.svelte
function EdgeLabel($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { x = 0, y = 0, width, height, selectEdgeOnClick = false, transparent = false, class: className, children, $$slots, $$events, ...rest } = $$props;
		const store = useStore();
		const edgeId = getEdgeIdContext("EdgeLabel must be used within a Custom Edge component");
		let z = derived(() => {
			return store.visible.edges.get(edgeId)?.zIndex;
		});
		$$renderer.push(`<div${attributes({
			class: clsx([
				"svelte-flow__edge-label",
				{ transparent },
				className
			]),
			tabindex: "-1",
			...rest
		}, "svelte-1wg91mu", void 0, {
			display: hideOnSSR().value ? "none" : void 0,
			cursor: selectEdgeOnClick ? "pointer" : void 0,
			transform: `translate(-50%, -50%) translate(${stringify(x)}px,${stringify(y)}px)`,
			"pointer-events": "all",
			width: toPxString(width),
			height: toPxString(height),
			"z-index": z()
		})}>`);
		children?.($$renderer);
		$$renderer.push(`<!----></div>`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/edges/BaseEdge.svelte
function BaseEdge($$renderer, $$props) {
	let { id, path, label, labelX, labelY, labelStyle, markerStart, markerEnd, style, interactionWidth = 20, class: className, $$slots, $$events, ...rest } = $$props;
	$$renderer.push(`<path${attr("id", id)}${attr("d", path)}${attr_class(clsx(["svelte-flow__edge-path", className]))}${attr("marker-start", markerStart)}${attr("marker-end", markerEnd)} fill="none"${attr_style(style)}></path>`);
	if (interactionWidth > 0) $$renderer.push(`<!--[0--><path${attributes({
		d: path,
		"stroke-opacity": 0,
		"stroke-width": interactionWidth,
		fill: "none",
		class: "svelte-flow__edge-interaction",
		...rest
	}, void 0, void 0, void 0, 3)}></path>`);
	else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]-->`);
	if (label) {
		$$renderer.push("<!--[0-->");
		EdgeLabel($$renderer, {
			x: labelX,
			y: labelY,
			style: labelStyle,
			selectEdgeOnClick: true,
			children: ($$renderer) => {
				$$renderer.push(`<!---->${escape_html(label)}`);
			},
			$$slots: { default: true }
		});
	} else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]-->`);
}
// node_modules/@xyflow/svelte/dist/lib/components/edges/BezierEdge.svelte
function BezierEdge($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { id, interactionWidth, label, labelStyle, markerEnd, markerStart, pathOptions, sourcePosition, sourceX, sourceY, style, targetPosition, targetX, targetY } = $$props;
		let $$d = derived(() => getBezierPath({
			sourceX,
			sourceY,
			targetX,
			targetY,
			sourcePosition,
			targetPosition,
			curvature: pathOptions?.curvature
		})), $$derived_array = derived(() => to_array($$d(), 3)), path = derived(() => $$derived_array()[0]), labelX = derived(() => $$derived_array()[1]), labelY = derived(() => $$derived_array()[2]);
		BaseEdge($$renderer, {
			id,
			path: path(),
			labelX: labelX(),
			labelY: labelY(),
			label,
			labelStyle,
			markerStart,
			markerEnd,
			interactionWidth,
			style
		});
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/edges/SmoothStepEdgeInternal.svelte
function SmoothStepEdgeInternal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { interactionWidth, label, labelStyle, style, markerEnd, markerStart, sourcePosition, sourceX, sourceY, targetPosition, targetX, targetY } = $$props;
		let $$d = derived(() => getSmoothStepPath({
			sourceX,
			sourceY,
			targetX,
			targetY,
			sourcePosition,
			targetPosition
		})), $$derived_array = derived(() => to_array($$d(), 3)), path = derived(() => $$derived_array()[0]), labelX = derived(() => $$derived_array()[1]), labelY = derived(() => $$derived_array()[2]);
		BaseEdge($$renderer, {
			path: path(),
			labelX: labelX(),
			labelY: labelY(),
			label,
			labelStyle,
			markerStart,
			markerEnd,
			interactionWidth,
			style
		});
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/edges/StraightEdgeInternal.svelte
function StraightEdgeInternal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { sourceX, sourceY, targetX, targetY, label, labelStyle, markerStart, markerEnd, interactionWidth, style } = $$props;
		let $$d = derived(() => getStraightPath({
			sourceX,
			sourceY,
			targetX,
			targetY
		})), $$derived_array = derived(() => to_array($$d(), 3)), path = derived(() => $$derived_array()[0]), labelX = derived(() => $$derived_array()[1]), labelY = derived(() => $$derived_array()[2]);
		BaseEdge($$renderer, {
			path: path(),
			labelX: labelX(),
			labelY: labelY(),
			label,
			labelStyle,
			markerStart,
			markerEnd,
			interactionWidth,
			style
		});
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/edges/StepEdgeInternal.svelte
function StepEdgeInternal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition, label, labelStyle, markerStart, markerEnd, interactionWidth, style } = $$props;
		let $$d = derived(() => getSmoothStepPath({
			sourceX,
			sourceY,
			targetX,
			targetY,
			sourcePosition,
			targetPosition,
			borderRadius: 0
		})), $$derived_array = derived(() => to_array($$d(), 3)), path = derived(() => $$derived_array()[0]), labelX = derived(() => $$derived_array()[1]), labelY = derived(() => $$derived_array()[2]);
		BaseEdge($$renderer, {
			path: path(),
			labelX: labelX(),
			labelY: labelY(),
			label,
			labelStyle,
			markerStart,
			markerEnd,
			interactionWidth,
			style
		});
	});
}
// node_modules/@xyflow/svelte/dist/lib/store/visibleElements.js
function getVisibleNodes(nodeLookup, transform, width, height) {
	const visibleNodes = /* @__PURE__ */ new Map();
	getNodesInside(nodeLookup, {
		x: 0,
		y: 0,
		width,
		height
	}, transform, true).forEach((node) => {
		visibleNodes.set(node.id, node);
	});
	return visibleNodes;
}
function getLayoutedEdges(options) {
	const { edges, defaultEdgeOptions, nodeLookup, previousEdges, connectionMode, onerror, onlyRenderVisible, elevateEdgesOnSelect, zIndexMode } = options;
	const layoutedEdges = /* @__PURE__ */ new Map();
	for (const edge of edges) {
		const sourceNode = nodeLookup.get(edge.source);
		const targetNode = nodeLookup.get(edge.target);
		if (!sourceNode || !targetNode || sourceNode.hidden || targetNode.hidden) continue;
		if (onlyRenderVisible) {
			const { visibleNodes, transform, width, height } = options;
			if (isEdgeVisible({
				sourceNode,
				targetNode,
				width,
				height,
				transform
			})) {
				visibleNodes.set(sourceNode.id, sourceNode);
				visibleNodes.set(targetNode.id, targetNode);
			} else continue;
		}
		const previous = previousEdges.get(edge.id);
		if (previous && edge === previous.edge && sourceNode == previous.sourceNode && targetNode == previous.targetNode) {
			layoutedEdges.set(edge.id, previous);
			continue;
		}
		const edgePosition = getEdgePosition({
			id: edge.id,
			sourceNode,
			targetNode,
			sourceHandle: edge.sourceHandle || null,
			targetHandle: edge.targetHandle || null,
			connectionMode,
			onError: onerror
		});
		if (edgePosition) layoutedEdges.set(edge.id, {
			...defaultEdgeOptions,
			...edge,
			...edgePosition,
			zIndex: getElevatedEdgeZIndex({
				selected: edge.selected,
				zIndex: edge.zIndex ?? defaultEdgeOptions.zIndex,
				sourceNode,
				targetNode,
				elevateOnSelect: elevateEdgesOnSelect,
				zIndexMode
			}),
			sourceNode,
			targetNode,
			edge
		});
	}
	return layoutedEdges;
}
// node_modules/@xyflow/svelte/dist/lib/store/initial-store.svelte.js
var devWarn = createDevWarn("Svelte Flow", "https://svelteflow.dev/");
var initialNodeTypes = {
	input: InputNode,
	output: OutputNode,
	default: DefaultNode,
	group: GroupNode
};
var initialEdgeTypes = {
	straight: StraightEdgeInternal,
	smoothstep: SmoothStepEdgeInternal,
	default: BezierEdge,
	step: StepEdgeInternal
};
function getInitialViewport(_nodesInitialized, fitView, initialViewport, width, height, nodeLookup) {
	if (fitView && !initialViewport && width && height) {
		const bounds = getInternalNodesBounds(nodeLookup, { filter: (node) => !!((node.width || node.initialWidth) && (node.height || node.initialHeight)) });
		return getViewportForBounds(bounds, width, height, .5, 2, .1);
	} else return initialViewport ?? {
		x: 0,
		y: 0,
		zoom: 1
	};
}
function getInitialStore(signals) {
	class SvelteFlowStore {
		#flowId = derived(() => signals.props.id ?? "1");
		get flowId() {
			return this.#flowId();
		}
		set flowId($$value) {
			return this.#flowId($$value);
		}
		domNode = null;
		panZoom = null;
		width = signals.width ?? 0;
		height = signals.height ?? 0;
		zIndexMode = signals.props.zIndexMode ?? "basic";
		#nodesInitialized = derived(() => {
			const { nodesInitialized } = adoptUserNodes(signals.nodes, this.nodeLookup, this.parentLookup, {
				nodeExtent: this.nodeExtent,
				nodeOrigin: this.nodeOrigin,
				elevateNodesOnSelect: signals.props.elevateNodesOnSelect ?? true,
				checkEquality: true,
				zIndexMode: this.zIndexMode
			});
			if (this.fitViewQueued && nodesInitialized) {
				if (this.fitViewOptions?.duration) this.resolveFitView();
				else
 /**
				* When no duration is set, viewport is set immediately which prevents an update
				* I do not understand why, however we are setting state in a derived which is a no-go
				*/
				queueMicrotask(() => {
					this.resolveFitView();
				});
			}
			return nodesInitialized;
		});
		get nodesInitialized() {
			return this.#nodesInitialized();
		}
		set nodesInitialized($$value) {
			return this.#nodesInitialized($$value);
		}
		#viewportInitialized = derived(() => this.panZoom !== null);
		get viewportInitialized() {
			return this.#viewportInitialized();
		}
		set viewportInitialized($$value) {
			return this.#viewportInitialized($$value);
		}
		#_edges = derived(() => {
			updateConnectionLookup(this.connectionLookup, this.edgeLookup, signals.edges);
			return signals.edges;
		});
		get _edges() {
			return this.#_edges();
		}
		set _edges($$value) {
			return this.#_edges($$value);
		}
		get nodes() {
			this.nodesInitialized;
			return signals.nodes;
		}
		set nodes(nodes) {
			signals.nodes = nodes;
		}
		get edges() {
			return this._edges;
		}
		set edges(edges) {
			signals.edges = edges;
		}
		_prevSelectedNodes = [];
		_prevSelectedNodeIds = /* @__PURE__ */ new Set();
		#selectedNodes = derived(() => {
			const selectedNodesCount = this._prevSelectedNodeIds.size;
			const selectedNodeIds = /* @__PURE__ */ new Set();
			const selectedNodes = this.nodes.filter((node) => {
				if (node.selected) {
					selectedNodeIds.add(node.id);
					this._prevSelectedNodeIds.delete(node.id);
				}
				return node.selected;
			});
			if (selectedNodesCount !== selectedNodeIds.size || this._prevSelectedNodeIds.size > 0) this._prevSelectedNodes = selectedNodes;
			this._prevSelectedNodeIds = selectedNodeIds;
			return this._prevSelectedNodes;
		});
		get selectedNodes() {
			return this.#selectedNodes();
		}
		set selectedNodes($$value) {
			return this.#selectedNodes($$value);
		}
		_prevSelectedEdges = [];
		_prevSelectedEdgeIds = /* @__PURE__ */ new Set();
		#selectedEdges = derived(() => {
			const selectedEdgesCount = this._prevSelectedEdgeIds.size;
			const selectedEdgeIds = /* @__PURE__ */ new Set();
			const selectedEdges = this.edges.filter((edge) => {
				if (edge.selected) {
					selectedEdgeIds.add(edge.id);
					this._prevSelectedEdgeIds.delete(edge.id);
				}
				return edge.selected;
			});
			if (selectedEdgesCount !== selectedEdgeIds.size || this._prevSelectedEdgeIds.size > 0) this._prevSelectedEdges = selectedEdges;
			this._prevSelectedEdgeIds = selectedEdgeIds;
			return this._prevSelectedEdges;
		});
		get selectedEdges() {
			return this.#selectedEdges();
		}
		set selectedEdges($$value) {
			return this.#selectedEdges($$value);
		}
		selectionChangeHandlers = /* @__PURE__ */ new Map();
		nodeLookup = /* @__PURE__ */ new Map();
		parentLookup = /* @__PURE__ */ new Map();
		connectionLookup = /* @__PURE__ */ new Map();
		edgeLookup = /* @__PURE__ */ new Map();
		_prevVisibleEdges = /* @__PURE__ */ new Map();
		#visible = derived(() => {
			const { nodes, _edges: edges, _prevVisibleEdges: previousEdges, nodeLookup, connectionMode, onerror, onlyRenderVisibleElements, defaultEdgeOptions, zIndexMode } = this;
			let visibleNodes;
			let visibleEdges;
			const options = {
				edges,
				defaultEdgeOptions,
				previousEdges,
				nodeLookup,
				connectionMode,
				elevateEdgesOnSelect: signals.props.elevateEdgesOnSelect ?? true,
				zIndexMode,
				onerror
			};
			if (onlyRenderVisibleElements) {
				const { viewport, width, height } = this;
				const transform = [
					viewport.x,
					viewport.y,
					viewport.zoom
				];
				visibleNodes = getVisibleNodes(nodeLookup, transform, width, height);
				visibleEdges = getLayoutedEdges({
					...options,
					onlyRenderVisible: true,
					visibleNodes,
					transform,
					width,
					height
				});
			} else {
				visibleNodes = this.nodeLookup;
				visibleEdges = getLayoutedEdges(options);
			}
			this._prevVisibleEdges = visibleEdges;
			return {
				nodes: visibleNodes,
				edges: visibleEdges
			};
		});
		get visible() {
			return this.#visible();
		}
		set visible($$value) {
			return this.#visible($$value);
		}
		#nodesDraggable = derived(() => signals.props.nodesDraggable ?? true);
		get nodesDraggable() {
			return this.#nodesDraggable();
		}
		set nodesDraggable($$value) {
			return this.#nodesDraggable($$value);
		}
		#nodesConnectable = derived(() => signals.props.nodesConnectable ?? true);
		get nodesConnectable() {
			return this.#nodesConnectable();
		}
		set nodesConnectable($$value) {
			return this.#nodesConnectable($$value);
		}
		#elementsSelectable = derived(() => signals.props.elementsSelectable ?? true);
		get elementsSelectable() {
			return this.#elementsSelectable();
		}
		set elementsSelectable($$value) {
			return this.#elementsSelectable($$value);
		}
		#nodesFocusable = derived(() => signals.props.nodesFocusable ?? true);
		get nodesFocusable() {
			return this.#nodesFocusable();
		}
		set nodesFocusable($$value) {
			return this.#nodesFocusable($$value);
		}
		#edgesFocusable = derived(() => signals.props.edgesFocusable ?? true);
		get edgesFocusable() {
			return this.#edgesFocusable();
		}
		set edgesFocusable($$value) {
			return this.#edgesFocusable($$value);
		}
		#disableKeyboardA11y = derived(() => signals.props.disableKeyboardA11y ?? false);
		get disableKeyboardA11y() {
			return this.#disableKeyboardA11y();
		}
		set disableKeyboardA11y($$value) {
			return this.#disableKeyboardA11y($$value);
		}
		#minZoom = derived(() => signals.props.minZoom ?? .5);
		get minZoom() {
			return this.#minZoom();
		}
		set minZoom($$value) {
			return this.#minZoom($$value);
		}
		#maxZoom = derived(() => signals.props.maxZoom ?? 2);
		get maxZoom() {
			return this.#maxZoom();
		}
		set maxZoom($$value) {
			return this.#maxZoom($$value);
		}
		#nodeOrigin = derived(() => signals.props.nodeOrigin ?? [0, 0]);
		get nodeOrigin() {
			return this.#nodeOrigin();
		}
		set nodeOrigin($$value) {
			return this.#nodeOrigin($$value);
		}
		#nodeExtent = derived(() => signals.props.nodeExtent ?? infiniteExtent);
		get nodeExtent() {
			return this.#nodeExtent();
		}
		set nodeExtent($$value) {
			return this.#nodeExtent($$value);
		}
		#translateExtent = derived(() => signals.props.translateExtent ?? infiniteExtent);
		get translateExtent() {
			return this.#translateExtent();
		}
		set translateExtent($$value) {
			return this.#translateExtent($$value);
		}
		#defaultEdgeOptions = derived(() => signals.props.defaultEdgeOptions ?? {});
		get defaultEdgeOptions() {
			return this.#defaultEdgeOptions();
		}
		set defaultEdgeOptions($$value) {
			return this.#defaultEdgeOptions($$value);
		}
		#nodeDragThreshold = derived(() => signals.props.nodeDragThreshold ?? 1);
		get nodeDragThreshold() {
			return this.#nodeDragThreshold();
		}
		set nodeDragThreshold($$value) {
			return this.#nodeDragThreshold($$value);
		}
		#autoPanOnNodeDrag = derived(() => signals.props.autoPanOnNodeDrag ?? true);
		get autoPanOnNodeDrag() {
			return this.#autoPanOnNodeDrag();
		}
		set autoPanOnNodeDrag($$value) {
			return this.#autoPanOnNodeDrag($$value);
		}
		#autoPanOnConnect = derived(() => signals.props.autoPanOnConnect ?? true);
		get autoPanOnConnect() {
			return this.#autoPanOnConnect();
		}
		set autoPanOnConnect($$value) {
			return this.#autoPanOnConnect($$value);
		}
		#autoPanOnNodeFocus = derived(() => signals.props.autoPanOnNodeFocus ?? true);
		get autoPanOnNodeFocus() {
			return this.#autoPanOnNodeFocus();
		}
		set autoPanOnNodeFocus($$value) {
			return this.#autoPanOnNodeFocus($$value);
		}
		#autoPanSpeed = derived(() => signals.props.autoPanSpeed ?? 15);
		get autoPanSpeed() {
			return this.#autoPanSpeed();
		}
		set autoPanSpeed($$value) {
			return this.#autoPanSpeed($$value);
		}
		#connectionDragThreshold = derived(() => signals.props.connectionDragThreshold ?? 1);
		get connectionDragThreshold() {
			return this.#connectionDragThreshold();
		}
		set connectionDragThreshold($$value) {
			return this.#connectionDragThreshold($$value);
		}
		fitViewQueued = signals.props.fitView ?? false;
		fitViewOptions = signals.props.fitViewOptions;
		fitViewResolver = null;
		#snapGrid = derived(() => signals.props.snapGrid ?? null);
		get snapGrid() {
			return this.#snapGrid();
		}
		set snapGrid($$value) {
			return this.#snapGrid($$value);
		}
		dragging = false;
		selectionRect = null;
		selectionKeyPressed = false;
		multiselectionKeyPressed = false;
		deleteKeyPressed = false;
		panActivationKeyPressed = false;
		zoomActivationKeyPressed = false;
		selectionRectMode = null;
		ariaLiveMessage = "";
		#selectionMode = derived(() => signals.props.selectionMode ?? SelectionMode.Partial);
		get selectionMode() {
			return this.#selectionMode();
		}
		set selectionMode($$value) {
			return this.#selectionMode($$value);
		}
		#nodeTypes = derived(() => ({
			...initialNodeTypes,
			...signals.props.nodeTypes
		}));
		get nodeTypes() {
			return this.#nodeTypes();
		}
		set nodeTypes($$value) {
			return this.#nodeTypes($$value);
		}
		#edgeTypes = derived(() => ({
			...initialEdgeTypes,
			...signals.props.edgeTypes
		}));
		get edgeTypes() {
			return this.#edgeTypes();
		}
		set edgeTypes($$value) {
			return this.#edgeTypes($$value);
		}
		#noPanClass = derived(() => signals.props.noPanClass ?? "nopan");
		get noPanClass() {
			return this.#noPanClass();
		}
		set noPanClass($$value) {
			return this.#noPanClass($$value);
		}
		#noDragClass = derived(() => signals.props.noDragClass ?? "nodrag");
		get noDragClass() {
			return this.#noDragClass();
		}
		set noDragClass($$value) {
			return this.#noDragClass($$value);
		}
		#noWheelClass = derived(() => signals.props.noWheelClass ?? "nowheel");
		get noWheelClass() {
			return this.#noWheelClass();
		}
		set noWheelClass($$value) {
			return this.#noWheelClass($$value);
		}
		#ariaLabelConfig = derived(() => mergeAriaLabelConfig(signals.props.ariaLabelConfig));
		get ariaLabelConfig() {
			return this.#ariaLabelConfig();
		}
		set ariaLabelConfig($$value) {
			return this.#ariaLabelConfig($$value);
		}
		_viewport = getInitialViewport(this.nodesInitialized, signals.props.fitView, signals.props.initialViewport, this.width, this.height, this.nodeLookup);
		get viewport() {
			return signals.viewport ?? this._viewport;
		}
		set viewport(newViewport) {
			if (signals.viewport) signals.viewport = newViewport;
			this._viewport = newViewport;
		}
		_connection = initialConnection;
		#connection = derived(() => {
			if (!this._connection.inProgress) return this._connection;
			return {
				...this._connection,
				to: pointToRendererPoint(this._connection.to, [
					this.viewport.x,
					this.viewport.y,
					this.viewport.zoom
				])
			};
		});
		get connection() {
			return this.#connection();
		}
		set connection($$value) {
			return this.#connection($$value);
		}
		#connectionMode = derived(() => signals.props.connectionMode ?? ConnectionMode.Strict);
		get connectionMode() {
			return this.#connectionMode();
		}
		set connectionMode($$value) {
			return this.#connectionMode($$value);
		}
		#connectionRadius = derived(() => signals.props.connectionRadius ?? 20);
		get connectionRadius() {
			return this.#connectionRadius();
		}
		set connectionRadius($$value) {
			return this.#connectionRadius($$value);
		}
		#isValidConnection = derived(() => signals.props.isValidConnection ?? (() => true));
		get isValidConnection() {
			return this.#isValidConnection();
		}
		set isValidConnection($$value) {
			return this.#isValidConnection($$value);
		}
		#selectNodesOnDrag = derived(() => signals.props.selectNodesOnDrag ?? true);
		get selectNodesOnDrag() {
			return this.#selectNodesOnDrag();
		}
		set selectNodesOnDrag($$value) {
			return this.#selectNodesOnDrag($$value);
		}
		#defaultMarkerColor = derived(() => signals.props.defaultMarkerColor === void 0 ? "#b1b1b7" : signals.props.defaultMarkerColor);
		get defaultMarkerColor() {
			return this.#defaultMarkerColor();
		}
		set defaultMarkerColor($$value) {
			return this.#defaultMarkerColor($$value);
		}
		#markers = derived(() => {
			return createMarkerIds(signals.edges, {
				defaultColor: this.defaultMarkerColor,
				id: this.flowId,
				defaultMarkerStart: this.defaultEdgeOptions.markerStart,
				defaultMarkerEnd: this.defaultEdgeOptions.markerEnd
			});
		});
		get markers() {
			return this.#markers();
		}
		set markers($$value) {
			return this.#markers($$value);
		}
		#onlyRenderVisibleElements = derived(() => signals.props.onlyRenderVisibleElements ?? false);
		get onlyRenderVisibleElements() {
			return this.#onlyRenderVisibleElements();
		}
		set onlyRenderVisibleElements($$value) {
			return this.#onlyRenderVisibleElements($$value);
		}
		#onerror = derived(() => signals.props.onflowerror ?? devWarn);
		get onerror() {
			return this.#onerror();
		}
		set onerror($$value) {
			return this.#onerror($$value);
		}
		#ondelete = derived(() => signals.props.ondelete);
		get ondelete() {
			return this.#ondelete();
		}
		set ondelete($$value) {
			return this.#ondelete($$value);
		}
		#onbeforedelete = derived(() => signals.props.onbeforedelete);
		get onbeforedelete() {
			return this.#onbeforedelete();
		}
		set onbeforedelete($$value) {
			return this.#onbeforedelete($$value);
		}
		#onbeforeconnect = derived(() => signals.props.onbeforeconnect);
		get onbeforeconnect() {
			return this.#onbeforeconnect();
		}
		set onbeforeconnect($$value) {
			return this.#onbeforeconnect($$value);
		}
		#onconnect = derived(() => signals.props.onconnect);
		get onconnect() {
			return this.#onconnect();
		}
		set onconnect($$value) {
			return this.#onconnect($$value);
		}
		#onconnectstart = derived(() => signals.props.onconnectstart);
		get onconnectstart() {
			return this.#onconnectstart();
		}
		set onconnectstart($$value) {
			return this.#onconnectstart($$value);
		}
		#onconnectend = derived(() => signals.props.onconnectend);
		get onconnectend() {
			return this.#onconnectend();
		}
		set onconnectend($$value) {
			return this.#onconnectend($$value);
		}
		#onbeforereconnect = derived(() => signals.props.onbeforereconnect);
		get onbeforereconnect() {
			return this.#onbeforereconnect();
		}
		set onbeforereconnect($$value) {
			return this.#onbeforereconnect($$value);
		}
		#onreconnect = derived(() => signals.props.onreconnect);
		get onreconnect() {
			return this.#onreconnect();
		}
		set onreconnect($$value) {
			return this.#onreconnect($$value);
		}
		#onreconnectstart = derived(() => signals.props.onreconnectstart);
		get onreconnectstart() {
			return this.#onreconnectstart();
		}
		set onreconnectstart($$value) {
			return this.#onreconnectstart($$value);
		}
		#onreconnectend = derived(() => signals.props.onreconnectend);
		get onreconnectend() {
			return this.#onreconnectend();
		}
		set onreconnectend($$value) {
			return this.#onreconnectend($$value);
		}
		#clickConnect = derived(() => signals.props.clickConnect ?? true);
		get clickConnect() {
			return this.#clickConnect();
		}
		set clickConnect($$value) {
			return this.#clickConnect($$value);
		}
		#onclickconnectstart = derived(() => signals.props.onclickconnectstart);
		get onclickconnectstart() {
			return this.#onclickconnectstart();
		}
		set onclickconnectstart($$value) {
			return this.#onclickconnectstart($$value);
		}
		#onclickconnectend = derived(() => signals.props.onclickconnectend);
		get onclickconnectend() {
			return this.#onclickconnectend();
		}
		set onclickconnectend($$value) {
			return this.#onclickconnectend($$value);
		}
		clickConnectStartHandle = null;
		#onselectiondrag = derived(() => signals.props.onselectiondrag);
		get onselectiondrag() {
			return this.#onselectiondrag();
		}
		set onselectiondrag($$value) {
			return this.#onselectiondrag($$value);
		}
		#onselectiondragstart = derived(() => signals.props.onselectiondragstart);
		get onselectiondragstart() {
			return this.#onselectiondragstart();
		}
		set onselectiondragstart($$value) {
			return this.#onselectiondragstart($$value);
		}
		#onselectiondragstop = derived(() => signals.props.onselectiondragstop);
		get onselectiondragstop() {
			return this.#onselectiondragstop();
		}
		set onselectiondragstop($$value) {
			return this.#onselectiondragstop($$value);
		}
		resolveFitView = async () => {
			if (!this.panZoom) return;
			await fitViewport({
				nodes: this.nodeLookup,
				width: this.width,
				height: this.height,
				panZoom: this.panZoom,
				minZoom: this.minZoom,
				maxZoom: this.maxZoom
			}, this.fitViewOptions);
			this.fitViewResolver?.resolve(true);
			/**
			* wait for the fitViewport to resolve before deleting the resolver,
			* we want to reuse the old resolver if the user calls fitView again in the mean time
			*/
			this.fitViewQueued = false;
			this.fitViewOptions = void 0;
			this.fitViewResolver = null;
		};
		_prefersDark = new MediaQuery("(prefers-color-scheme: dark)", signals.props.colorModeSSR === "dark");
		#colorMode = derived(() => signals.props.colorMode === "system" ? this._prefersDark.current ? "dark" : "light" : signals.props.colorMode ?? "light");
		get colorMode() {
			return this.#colorMode();
		}
		set colorMode($$value) {
			return this.#colorMode($$value);
		}
		constructor() {
			if (process.env.NODE_ENV === "development") {
				warnIfDeeplyReactive(signals.nodes, "nodes");
				warnIfDeeplyReactive(signals.edges, "edges");
			}
		}
		resetStoreValues() {
			this.dragging = false;
			this.selectionRect = null;
			this.selectionRectMode = null;
			this.selectionKeyPressed = false;
			this.multiselectionKeyPressed = false;
			this.deleteKeyPressed = false;
			this.panActivationKeyPressed = false;
			this.zoomActivationKeyPressed = false;
			this._connection = initialConnection;
			this.clickConnectStartHandle = null;
			this.viewport = signals.props.initialViewport ?? {
				x: 0,
				y: 0,
				zoom: 1
			};
			this.ariaLiveMessage = "";
		}
	}
	return new SvelteFlowStore();
}
function warnIfDeeplyReactive(array, name) {
	try {
		if (array && array.length > 0) structuredClone(array[0]);
	} catch {
		console.warn(`Use $state.raw for ${name} to prevent performance issues.`);
	}
}
// node_modules/@xyflow/svelte/dist/lib/hooks/useStore.js
var providerErrorMessage = errorMessages["error001"]("svelte");
function useStore() {
	const storeContext = getContext(key);
	if (!storeContext) throw new Error(providerErrorMessage);
	return storeContext.getStore();
}
// node_modules/@xyflow/svelte/dist/lib/store/index.js
var key = Symbol();
function createStore(signals) {
	const store = getInitialStore(signals);
	function setNodeTypes(nodeTypes) {
		store.nodeTypes = {
			...initialNodeTypes,
			...nodeTypes
		};
	}
	function setEdgeTypes(edgeTypes) {
		store.edgeTypes = {
			...initialEdgeTypes,
			...edgeTypes
		};
	}
	function addEdge(edgeParams) {
		store.edges = addEdge$1(edgeParams, store.edges, { onError: store.onerror });
	}
	const updateNodePositions = (nodeDragItems, dragging = false) => {
		store.nodes = store.nodes.map((node) => {
			if (store.connection.inProgress && store.connection.fromNode.id === node.id) {
				const internalNode = store.nodeLookup.get(node.id);
				if (internalNode) store.connection = {
					...store.connection,
					from: getHandlePosition(internalNode, store.connection.fromHandle, Position.Left, true)
				};
			}
			const dragItem = nodeDragItems.get(node.id);
			return dragItem ? {
				...node,
				position: dragItem.position,
				dragging
			} : node;
		});
	};
	function updateNodeInternals$1(updates) {
		const { changes, updatedInternals } = updateNodeInternals(updates, store.nodeLookup, store.parentLookup, store.domNode, store.nodeOrigin, store.nodeExtent, store.zIndexMode);
		if (!updatedInternals) return;
		updateAbsolutePositions(store.nodeLookup, store.parentLookup, {
			nodeOrigin: store.nodeOrigin,
			nodeExtent: store.nodeExtent,
			zIndexMode: store.zIndexMode
		});
		if (store.fitViewQueued) store.resolveFitView();
		const newNodes = /* @__PURE__ */ new Map();
		for (const change of changes) {
			const userNode = store.nodeLookup.get(change.id)?.internals.userNode;
			if (!userNode) continue;
			const node = { ...userNode };
			switch (change.type) {
				case "dimensions": {
					const measured = {
						...node.measured,
						...change.dimensions
					};
					if (change.setAttributes) {
						node.width = change.dimensions?.width ?? node.width;
						node.height = change.dimensions?.height ?? node.height;
					}
					node.measured = measured;
					break;
				}
				case "position": node.position = change.position ?? node.position;
			}
			newNodes.set(change.id, node);
		}
		store.nodes = store.nodes.map((node) => newNodes.get(node.id) ?? node);
	}
	function fitView(options) {
		const fitViewResolver = store.fitViewResolver ?? Promise.withResolvers();
		store.fitViewQueued = true;
		store.fitViewOptions = options;
		store.fitViewResolver = fitViewResolver;
		store.nodes = [...store.nodes];
		return fitViewResolver.promise;
	}
	async function setCenter(x, y, options) {
		const nextZoom = typeof options?.zoom !== "undefined" ? options.zoom : store.maxZoom;
		const currentPanZoom = store.panZoom;
		if (!currentPanZoom) return false;
		await currentPanZoom.setViewport({
			x: store.width / 2 - x * nextZoom,
			y: store.height / 2 - y * nextZoom,
			zoom: nextZoom
		}, {
			duration: options?.duration,
			ease: options?.ease,
			interpolate: options?.interpolate
		});
		return true;
	}
	async function zoomBy(factor, options) {
		const panZoom = store.panZoom;
		if (!panZoom) return false;
		return panZoom.scaleBy(factor, options);
	}
	async function zoomIn(options) {
		return zoomBy(1.2, options);
	}
	function zoomOut(options) {
		return zoomBy(1 / 1.2, options);
	}
	function setMinZoom(minZoom) {
		const panZoom = store.panZoom;
		if (panZoom) {
			panZoom.setScaleExtent([minZoom, store.maxZoom]);
			store.minZoom = minZoom;
		}
	}
	function setMaxZoom(maxZoom) {
		const panZoom = store.panZoom;
		if (panZoom) {
			panZoom.setScaleExtent([store.minZoom, maxZoom]);
			store.maxZoom = maxZoom;
		}
	}
	function setTranslateExtent(extent) {
		const panZoom = store.panZoom;
		if (panZoom) {
			panZoom.setTranslateExtent(extent);
			store.translateExtent = extent;
		}
	}
	function deselect(elements, elementsToDeselect = null) {
		let deselected = false;
		const newElements = elements.map((element) => {
			if ((elementsToDeselect ? elementsToDeselect.has(element.id) : true) && element.selected) {
				deselected = true;
				return {
					...element,
					selected: false
				};
			}
			return element;
		});
		return [deselected, newElements];
	}
	function unselectNodesAndEdges(params) {
		const nodesToDeselect = params?.nodes ? new Set(params.nodes.map((node) => node.id)) : null;
		const [nodesDeselected, newNodes] = deselect(store.nodes, nodesToDeselect);
		if (nodesDeselected) store.nodes = newNodes;
		const edgesToDeselect = params?.edges ? new Set(params.edges.map((node) => node.id)) : null;
		const [edgesDeselected, newEdges] = deselect(store.edges, edgesToDeselect);
		if (edgesDeselected) store.edges = newEdges;
	}
	function addSelectedNodes(ids) {
		const isMultiSelection = store.multiselectionKeyPressed;
		store.nodes = store.nodes.map((node) => {
			const nodeWillBeSelected = ids.includes(node.id);
			const selected = isMultiSelection ? node.selected || nodeWillBeSelected : nodeWillBeSelected;
			if (!!node.selected !== selected) return {
				...node,
				selected
			};
			return node;
		});
		if (!isMultiSelection) unselectNodesAndEdges({ nodes: [] });
	}
	function addSelectedEdges(ids) {
		const isMultiSelection = store.multiselectionKeyPressed;
		store.edges = store.edges.map((edge) => {
			const edgeWillBeSelected = ids.includes(edge.id);
			const selected = isMultiSelection ? edge.selected || edgeWillBeSelected : edgeWillBeSelected;
			if (!!edge.selected !== selected) return {
				...edge,
				selected
			};
			return edge;
		});
		if (!isMultiSelection) unselectNodesAndEdges({ edges: [] });
	}
	function handleNodeSelection(id, unselect, nodeRef) {
		const node = store.nodeLookup.get(id);
		if (!node) {
			store.onerror("012", errorMessages["error012"](id));
			return;
		}
		store.selectionRect = null;
		store.selectionRectMode = null;
		if (!node.selected) addSelectedNodes([id]);
		else if (unselect || node.selected && store.multiselectionKeyPressed) {
			unselectNodesAndEdges({
				nodes: [node.internals.userNode],
				edges: []
			});
			requestAnimationFrame(() => nodeRef?.blur());
		}
	}
	function handleEdgeSelection(id) {
		const edge = store.edgeLookup.get(id);
		if (!edge) {
			store.onerror("016", errorMessages["error016"](id));
			return;
		}
		if (edge.selectable || store.elementsSelectable && typeof edge.selectable === "undefined") {
			store.selectionRect = null;
			store.selectionRectMode = null;
			if (!edge.selected) addSelectedEdges([id]);
			else if (edge.selected && store.multiselectionKeyPressed) unselectNodesAndEdges({
				nodes: [],
				edges: [edge]
			});
		}
	}
	function moveSelectedNodes(direction, factor) {
		const { nodeExtent, snapGrid, nodeOrigin, nodeLookup, nodesDraggable, onerror } = store;
		const nodeUpdates = /* @__PURE__ */ new Map();
		const xVelo = snapGrid?.[0] ?? 5;
		const yVelo = snapGrid?.[1] ?? 5;
		const xDiff = direction.x * xVelo * factor;
		const yDiff = direction.y * yVelo * factor;
		for (const node of nodeLookup.values()) {
			if (!(node.selected && (node.draggable || nodesDraggable && typeof node.draggable === "undefined"))) continue;
			let nextPosition = {
				x: node.internals.positionAbsolute.x + xDiff,
				y: node.internals.positionAbsolute.y + yDiff
			};
			if (snapGrid) nextPosition = snapPosition(nextPosition, snapGrid);
			const { position, positionAbsolute } = calculateNodePosition({
				nodeId: node.id,
				nextPosition,
				nodeLookup,
				nodeExtent,
				nodeOrigin,
				onError: onerror
			});
			node.position = position;
			node.internals.positionAbsolute = positionAbsolute;
			nodeUpdates.set(node.id, node);
		}
		updateNodePositions(nodeUpdates);
	}
	function panBy$1(delta) {
		return panBy({
			delta,
			panZoom: store.panZoom,
			transform: [
				store.viewport.x,
				store.viewport.y,
				store.viewport.zoom
			],
			translateExtent: store.translateExtent,
			width: store.width,
			height: store.height
		});
	}
	const updateConnection = (newConnection) => {
		store._connection = { ...newConnection };
	};
	function cancelConnection() {
		store._connection = initialConnection;
	}
	function reset() {
		store.resetStoreValues();
		unselectNodesAndEdges();
	}
	return Object.assign(store, {
		setNodeTypes,
		setEdgeTypes,
		addEdge,
		updateNodePositions,
		updateNodeInternals: updateNodeInternals$1,
		zoomIn,
		zoomOut,
		fitView,
		setCenter,
		setMinZoom,
		setMaxZoom,
		setTranslateExtent,
		unselectNodesAndEdges,
		addSelectedNodes,
		addSelectedEdges,
		handleNodeSelection,
		handleEdgeSelection,
		moveSelectedNodes,
		panBy: panBy$1,
		updateConnection,
		cancelConnection,
		reset
	});
}
// node_modules/@xyflow/svelte/dist/lib/container/Zoom/Zoom.svelte
function Zoom($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { store = void 0, panOnScrollMode, preventScrolling, zoomOnScroll, zoomOnDoubleClick, zoomOnPinch, panOnDrag, panOnScroll, panOnScrollSpeed, paneClickDistance, selectionOnDrag, onmovestart, onmove, onmoveend, oninit, children } = $$props;
		derived(() => store.panActivationKeyPressed || panOnDrag);
		derived(() => store.panActivationKeyPressed || panOnScroll);
		const { viewport: initialViewport } = store;
		$$renderer.push(`<div class="svelte-flow__zoom svelte-flow__container">`);
		children($$renderer);
		$$renderer.push(`<!----></div>`);
		bind_props($$props, { store });
	});
}
// node_modules/@xyflow/svelte/dist/lib/container/Pane/Pane.svelte
function Pane($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { store = void 0, panOnDrag = true, paneClickDistance = 1, selectionOnDrag, autoPanOnSelection = true, onpaneclick, onpanecontextmenu, onselectionstart, onselectionend, children } = $$props;
		let panOnDragActive = derived(() => store.panActivationKeyPressed || panOnDrag);
		let isSelecting = derived(() => store.selectionKeyPressed || !!store.selectionRect || selectionOnDrag && panOnDragActive() !== true);
		derived(() => store.elementsSelectable && (isSelecting() || store.selectionRectMode === "user"));
		let autoPanId = 0;
		function cleanupAutoPan() {
			cancelAnimationFrame(autoPanId);
			autoPanId = 0;
		}
		onDestroy(() => {
			if (typeof window !== "undefined") cleanupAutoPan();
		});
		$$renderer.push(`<div${attr_class("svelte-flow__pane svelte-flow__container", void 0, {
			"draggable": panOnDrag === true || Array.isArray(panOnDrag) && panOnDrag.includes(0),
			"dragging": store.dragging,
			"selection": isSelecting()
		})}>`);
		children($$renderer);
		$$renderer.push(`<!----></div>`);
		bind_props($$props, { store });
	});
}
// node_modules/@xyflow/svelte/dist/lib/container/Viewport/Viewport.svelte
function Viewport($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { store = void 0, children } = $$props;
		$$renderer.push(`<div class="svelte-flow__viewport xyflow__viewport svelte-flow__container"${attr_style("", { transform: `translate(${stringify(store.viewport.x)}px, ${stringify(store.viewport.y)}px) scale(${stringify(store.viewport.zoom)})` })}>`);
		children($$renderer);
		$$renderer.push(`<!----></div>`);
		bind_props($$props, { store });
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/A11yDescriptions/A11yDescriptions.svelte
function A11yDescriptions($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { store } = $$props;
		$$renderer.push(`<div${attr("id", `${ARIA_NODE_DESC_KEY}-${store.flowId}`)} class="a11y-hidden svelte-13pq11u">${escape_html(store.disableKeyboardA11y ? store.ariaLabelConfig["node.a11yDescription.default"] : store.ariaLabelConfig["node.a11yDescription.keyboardDisabled"])}</div> <div${attr("id", `${ARIA_EDGE_DESC_KEY}-${store.flowId}`)} class="a11y-hidden svelte-13pq11u">${escape_html(store.ariaLabelConfig["edge.a11yDescription.default"])}</div> `);
		if (!store.disableKeyboardA11y) $$renderer.push(`<!--[0--><div${attr("id", `${ARIA_LIVE_MESSAGE}-${store.flowId}`)} aria-live="assertive" aria-atomic="true" class="a11y-live-msg svelte-13pq11u">${escape_html(store.ariaLiveMessage)}</div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/A11yDescriptions/index.js
var ARIA_NODE_DESC_KEY = "svelte-flow__node-desc";
var ARIA_EDGE_DESC_KEY = "svelte-flow__edge-desc";
var ARIA_LIVE_MESSAGE = "svelte-flow__aria-live";
// node_modules/@xyflow/svelte/dist/lib/components/NodeWrapper/NodeWrapper.svelte
function NodeWrapper($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { store = void 0, node, resizeObserver, nodeClickDistance, onnodeclick, onnodedrag, onnodedragstart, onnodedragstop, onnodepointerenter, onnodepointerleave, onnodepointermove, onnodecontextmenu } = $$props, data = derived(() => fallback(node.data, () => ({}), true)), selected = derived(() => fallback(node.selected, false)), _draggable = derived(() => node.draggable), _selectable = derived(() => node.selectable), deletable = derived(() => fallback(node.deletable, true)), _connectable = derived(() => node.connectable), _focusable = derived(() => node.focusable), hidden = derived(() => fallback(node.hidden, false)), dragging = derived(() => fallback(node.dragging, false)), style = derived(() => fallback(node.style, "")), className = derived(() => node.class), type = derived(() => fallback(node.type, "default")), parentId = derived(() => node.parentId), sourcePosition = derived(() => node.sourcePosition), targetPosition = derived(() => node.targetPosition), measuredWidth = derived(() => fallback(node.measured, () => ({
			width: 0,
			height: 0
		}), true).width), measuredHeight = derived(() => fallback(node.measured, () => ({
			width: 0,
			height: 0
		}), true).height), initialWidth = derived(() => node.initialWidth), initialHeight = derived(() => node.initialHeight), width = derived(() => node.width), height = derived(() => node.height), dragHandle = derived(() => node.dragHandle), zIndex = derived(() => fallback(node.internals.z, 0)), positionX = derived(() => node.internals.positionAbsolute.x), positionY = derived(() => node.internals.positionAbsolute.y);
		derived(() => node.internals.userNode);
		let { id } = node;
		let draggable = derived(() => _draggable() ?? store.nodesDraggable);
		let selectable = derived(() => _selectable() ?? store.elementsSelectable);
		let connectable = derived(() => _connectable() ?? store.nodesConnectable);
		let hasDimensions = derived(() => nodeHasDimensions(node));
		let hasHandleBounds = derived(() => !!node.internals.handleBounds);
		derived(() => hasDimensions() && hasHandleBounds());
		let focusable = derived(() => _focusable() ?? store.nodesFocusable);
		function isInParentLookup(id) {
			return store.parentLookup.has(id);
		}
		let isParent = derived(() => isInParentLookup(id));
		type();
		sourcePosition();
		targetPosition();
		let NodeComponent = derived(() => store.nodeTypes[type()] ?? DefaultNode);
		derived(() => store.ariaLabelConfig);
		let connectableContext = { get value() {
			return connectable();
		} };
		setNodeIdContext(id);
		setNodeConnectableContext(connectableContext);
		if (process.env.NODE_ENV === "development") {}
		let nodeStyle = derived(() => {
			const w = measuredWidth() === void 0 ? width() ?? initialWidth() : width();
			const h = measuredHeight() === void 0 ? height() ?? initialHeight() : height();
			if (w === void 0 && h === void 0 && style() === void 0) return;
			return `${style()};${w ? `width:${toPxString(w)};` : ""}${h ? `height:${toPxString(h)};` : ""}`;
		});
		onDestroy(() => {});
		if (!hidden()) {
			$$renderer.push(`<!--[0--><div${attributes({
				"data-id": id,
				class: clsx([
					"svelte-flow__node",
					`svelte-flow__node-${type()}`,
					className()
				]),
				style: nodeStyle(),
				tabindex: focusable() ? 0 : void 0,
				role: node.ariaRole ?? (focusable() ? "group" : void 0),
				"aria-label": node.ariaLabel,
				"aria-roledescription": "node",
				"aria-describedby": store.disableKeyboardA11y ? void 0 : `${ARIA_NODE_DESC_KEY}-${store.flowId}`,
				...node.domAttributes
			}, void 0, {
				dragging,
				selected,
				draggable,
				connectable,
				selectable,
				nopan: draggable(),
				parent: isParent()
			}, {
				"z-index": zIndex(),
				transform: `translate(${stringify(positionX())}px, ${stringify(positionY())}px)`,
				visibility: hasDimensions() ? "visible" : "hidden"
			})}>`);
			if (NodeComponent()) {
				$$renderer.push("<!--[-->");
				NodeComponent()($$renderer, {
					data: data(),
					id,
					selected: selected(),
					selectable: selectable(),
					deletable: deletable(),
					sourcePosition: sourcePosition(),
					targetPosition: targetPosition(),
					zIndex: zIndex(),
					dragging: dragging(),
					draggable: draggable(),
					dragHandle: dragHandle(),
					parentId: parentId(),
					type: type(),
					isConnectable: connectable(),
					positionAbsoluteX: positionX(),
					positionAbsoluteY: positionY(),
					width: width(),
					height: height()
				});
				$$renderer.push("<!--]-->");
			} else {
				$$renderer.push("<!--[!-->");
				$$renderer.push("<!--]-->");
			}
			$$renderer.push(`</div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
		bind_props($$props, { store });
	});
}
// node_modules/@xyflow/svelte/dist/lib/container/NodeRenderer/NodeRenderer.svelte
function NodeRenderer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { store = void 0, nodeClickDistance, onnodeclick, onnodecontextmenu, onnodepointerenter, onnodepointermove, onnodepointerleave, onnodedrag, onnodedragstart, onnodedragstop } = $$props;
		const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver((entries) => {
			const updates = /* @__PURE__ */ new Map();
			entries.forEach((entry) => {
				const id = entry.target.getAttribute("data-id");
				updates.set(id, {
					id,
					nodeElement: entry.target,
					force: true
				});
			});
			store.updateNodeInternals(updates);
		});
		onDestroy(() => {
			resizeObserver?.disconnect();
		});
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<div class="svelte-flow__nodes"><!--[-->`);
			const each_array = ensure_array_like(store.visible.nodes.values());
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let node = each_array[$$index];
				NodeWrapper($$renderer, {
					node,
					resizeObserver,
					nodeClickDistance,
					onnodeclick,
					onnodepointerenter,
					onnodepointermove,
					onnodepointerleave,
					onnodedrag,
					onnodedragstart,
					onnodedragstop,
					onnodecontextmenu,
					get store() {
						return store;
					},
					set store($$value) {
						store = $$value;
						$$settled = false;
					}
				});
			}
			$$renderer.push(`<!--]--></div>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		bind_props($$props, { store });
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/EdgeWrapper/EdgeWrapper.svelte
function EdgeWrapper($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { edge, store = void 0, onedgeclick, onedgecontextmenu, onedgepointerenter, onedgepointerleave } = $$props;
		let id = derived(() => edge.id), source = derived(() => edge.source), target = derived(() => edge.target), sourceX = derived(() => edge.sourceX), sourceY = derived(() => edge.sourceY), targetX = derived(() => edge.targetX), targetY = derived(() => edge.targetY), sourcePosition = derived(() => edge.sourcePosition), targetPosition = derived(() => edge.targetPosition), animated = derived(() => fallback(edge.animated, false)), selected = derived(() => fallback(edge.selected, false)), label = derived(() => edge.label), labelStyle = derived(() => edge.labelStyle), data = derived(() => fallback(edge.data, () => ({}), true)), style = derived(() => edge.style), interactionWidth = derived(() => edge.interactionWidth), type = derived(() => fallback(edge.type, "default")), sourceHandle = derived(() => edge.sourceHandle), targetHandle = derived(() => edge.targetHandle), markerStart = derived(() => edge.markerStart), markerEnd = derived(() => edge.markerEnd), _selectable = derived(() => edge.selectable), _focusable = derived(() => edge.focusable), deletable = derived(() => fallback(edge.deletable, true)), hidden = derived(() => edge.hidden), zIndex = derived(() => edge.zIndex), className = derived(() => edge.class), ariaLabel = derived(() => edge.ariaLabel);
		setEdgeIdContext(id());
		let selectable = derived(() => _selectable() ?? store.elementsSelectable);
		let focusable = derived(() => _focusable() ?? store.edgesFocusable);
		let EdgeComponent = derived(() => store.edgeTypes[type()] ?? BezierEdge);
		let markerStartUrl = derived(() => markerStart() ? `url('#${getMarkerId(markerStart(), store.flowId)}')` : void 0);
		let markerEndUrl = derived(() => markerEnd() ? `url('#${getMarkerId(markerEnd(), store.flowId)}')` : void 0);
		if (!hidden()) {
			$$renderer.push(`<!--[0--><svg class="svelte-flow__edge-wrapper"${attr_style("", { "z-index": zIndex() })}><g${attributes({
				class: clsx(["svelte-flow__edge", className()]),
				"data-id": id(),
				"aria-label": ariaLabel() === null ? void 0 : ariaLabel() ? ariaLabel() : `Edge from ${source()} to ${target()}`,
				"aria-describedby": focusable() ? `${ARIA_EDGE_DESC_KEY}-${store.flowId}` : void 0,
				role: edge.ariaRole ?? (focusable() ? "group" : "img"),
				"aria-roledescription": "edge",
				tabindex: focusable() ? 0 : void 0,
				...edge.domAttributes
			}, void 0, {
				animated,
				selected,
				selectable
			}, void 0, 3)}>`);
			if (EdgeComponent()) {
				$$renderer.push("<!--[-->");
				EdgeComponent()($$renderer, {
					id: id(),
					source: source(),
					target: target(),
					sourceX: sourceX(),
					sourceY: sourceY(),
					targetX: targetX(),
					targetY: targetY(),
					sourcePosition: sourcePosition(),
					targetPosition: targetPosition(),
					animated: animated(),
					selected: selected(),
					label: label(),
					labelStyle: labelStyle(),
					data: data(),
					style: style(),
					interactionWidth: interactionWidth(),
					selectable: selectable(),
					deletable: deletable(),
					type: type(),
					sourceHandleId: sourceHandle(),
					targetHandleId: targetHandle(),
					markerStart: markerStartUrl(),
					markerEnd: markerEndUrl()
				});
				$$renderer.push("<!--]-->");
			} else {
				$$renderer.push("<!--[!-->");
				$$renderer.push("<!--]-->");
			}
			$$renderer.push(`</g></svg>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
		bind_props($$props, { store });
	});
}
// node_modules/@xyflow/svelte/dist/lib/container/EdgeRenderer/MarkerDefinition/MarkerDefinition.svelte
function MarkerDefinition($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const store = useStore();
		$$renderer.push(`<defs><!--[-->`);
		const each_array = ensure_array_like(store.markers);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let marker = each_array[$$index];
			Marker($$renderer, spread_props([marker]));
		}
		$$renderer.push(`<!--]--></defs>`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/container/EdgeRenderer/MarkerDefinition/Marker.svelte
function Marker($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { id, type, width = 12.5, height = 12.5, markerUnits = "strokeWidth", orient = "auto-start-reverse", color = "none", strokeWidth } = $$props;
		$$renderer.push(`<marker class="svelte-flow__arrowhead"${attr("id", id)}${attr("markerWidth", `${width}`)}${attr("markerHeight", `${height}`)} viewBox="-10 -10 20 20"${attr("markerUnits", markerUnits)}${attr("orient", orient)} refX="0" refY="0">`);
		if (type === MarkerType.Arrow) $$renderer.push(`<!--[0--><polyline class="arrow" fill="none" stroke-linecap="round" stroke-linejoin="round"${attr("stroke-width", strokeWidth)} points="-5,-4 0,0 -5,4"${attr_style("", { stroke: color })}></polyline>`);
		else if (type === MarkerType.ArrowClosed) $$renderer.push(`<!--[1--><polyline class="arrowclosed" stroke-linecap="round" stroke-linejoin="round"${attr("stroke-width", strokeWidth)} points="-5,-4 0,0 -5,4 -5,-4"${attr_style("", {
			stroke: color,
			fill: color
		})}></polyline>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></marker>`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/container/EdgeRenderer/EdgeRenderer.svelte
function EdgeRenderer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { store = void 0, onedgeclick, onedgecontextmenu, onedgepointerenter, onedgepointerleave } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<div class="svelte-flow__edges"><svg class="svelte-flow__marker">`);
			MarkerDefinition($$renderer, {});
			$$renderer.push(`<!----></svg> <!--[-->`);
			const each_array = ensure_array_like(store.visible.edges.values());
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let edge = each_array[$$index];
				EdgeWrapper($$renderer, {
					edge,
					onedgeclick,
					onedgecontextmenu,
					onedgepointerenter,
					onedgepointerleave,
					get store() {
						return store;
					},
					set store($$value) {
						store = $$value;
						$$settled = false;
					}
				});
			}
			$$renderer.push(`<!--]--></div>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		bind_props($$props, { store });
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/Selection/Selection.svelte
function Selection($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { x = 0, y = 0, width = 0, height = 0, isVisible = true } = $$props;
		if (isVisible) $$renderer.push(`<!--[0--><div class="svelte-flow__selection svelte-1vr3gfi"${attr_style("", {
			width: typeof width === "string" ? width : toPxString(width),
			height: typeof height === "string" ? height : toPxString(height),
			transform: `translate(${x}px, ${y}px)`
		})}></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/NodeSelection/NodeSelection.svelte
function NodeSelection($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { store = void 0, onnodedrag, onnodedragstart, onnodedragstop, onselectionclick, onselectioncontextmenu } = $$props;
		let bounds = derived(() => {
			if (store.selectionRectMode === "nodes") {
				store.nodes;
				const nodeBounds = getInternalNodesBounds(store.nodeLookup, { filter: (node) => !!node.selected });
				if (nodeBounds.width > 0 && nodeBounds.height > 0) return nodeBounds;
			}
			return null;
		});
		if (store.selectionRectMode === "nodes" && bounds() && isNumeric(bounds().x) && isNumeric(bounds().y)) {
			$$renderer.push(`<!--[0--><div${attr_class(clsx(["svelte-flow__selection-wrapper", store.noPanClass]), "svelte-sf2y5e")}${attr("role", store.disableKeyboardA11y ? void 0 : "button")}${attr("tabindex", store.disableKeyboardA11y ? void 0 : -1)}${attr_style("", {
				width: toPxString(bounds().width),
				height: toPxString(bounds().height),
				transform: `translate(${stringify(bounds().x)}px, ${stringify(bounds().y)}px)`
			})}>`);
			Selection($$renderer, {
				width: "100%",
				height: "100%",
				x: 0,
				y: 0
			});
			$$renderer.push(`<!----></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
		bind_props($$props, { store });
	});
}
// node_modules/@xyflow/svelte/dist/lib/hooks/useSvelteFlow.svelte.js
function useSvelteFlow() {
	const store = derived(useStore);
	const getNodeRect = (node) => {
		const nodeToUse = isNode(node) ? node : store().nodeLookup.get(node.id);
		const position = nodeToUse.parentId ? evaluateAbsolutePosition(nodeToUse.position, nodeToUse.measured, nodeToUse.parentId, store().nodeLookup, store().nodeOrigin) : nodeToUse.position;
		const nodeWithPosition = {
			...nodeToUse,
			position,
			width: nodeToUse.measured?.width ?? nodeToUse.width,
			height: nodeToUse.measured?.height ?? nodeToUse.height
		};
		return nodeToRect(nodeWithPosition);
	};
	function updateNode(id, nodeUpdate, options = { replace: false }) {
		store().nodes = run(() => store().nodes).map((node) => {
			if (node.id === id) {
				const nextNode = typeof nodeUpdate === "function" ? nodeUpdate(node) : nodeUpdate;
				return options?.replace && isNode(nextNode) ? nextNode : {
					...node,
					...nextNode
				};
			}
			return node;
		});
	}
	function updateEdge(id, edgeUpdate, options = { replace: false }) {
		store().edges = run(() => store().edges).map((edge) => {
			if (edge.id === id) {
				const nextEdge = typeof edgeUpdate === "function" ? edgeUpdate(edge) : edgeUpdate;
				return options.replace && isEdge(nextEdge) ? nextEdge : {
					...edge,
					...nextEdge
				};
			}
			return edge;
		});
	}
	const getInternalNode = (id) => store().nodeLookup.get(id);
	return {
		zoomIn: store().zoomIn,
		zoomOut: store().zoomOut,
		getInternalNode,
		getNode: (id) => getInternalNode(id)?.internals.userNode,
		getNodes: (ids) => ids === void 0 ? store().nodes : getElements(store().nodeLookup, ids),
		getEdge: (id) => store().edgeLookup.get(id),
		getEdges: (ids) => ids === void 0 ? store().edges : getElements(store().edgeLookup, ids),
		setZoom: async (zoomLevel, options) => {
			const panZoom = store().panZoom;
			return panZoom ? panZoom.scaleTo(zoomLevel, options) : false;
		},
		getZoom: () => store().viewport.zoom,
		setViewport: async (nextViewport, options) => {
			const currentViewport = store().viewport;
			if (!store().panZoom) return false;
			await store().panZoom.setViewport({
				x: nextViewport.x ?? currentViewport.x,
				y: nextViewport.y ?? currentViewport.y,
				zoom: nextViewport.zoom ?? currentViewport.zoom
			}, options);
			return true;
		},
		getViewport: () => snapshot(store().viewport),
		setCenter: async (x, y, options) => store().setCenter(x, y, options),
		fitView: (options) => store().fitView(options),
		fitBounds: async (bounds, options) => {
			if (!store().panZoom) return false;
			const viewport = getViewportForBounds(bounds, store().width, store().height, store().minZoom, store().maxZoom, options?.padding ?? .1);
			await store().panZoom.setViewport(viewport, {
				duration: options?.duration,
				ease: options?.ease,
				interpolate: options?.interpolate
			});
			return true;
		},
		/**
		* Partial is defined as "the 2 nodes/areas are intersecting partially".
		* If a is contained in b or b is contained in a, they are both
		* considered fully intersecting.
		*/
		getIntersectingNodes: (nodeOrRect, partially = true, nodesToIntersect) => {
			const isRect = isRectObject(nodeOrRect);
			const nodeRect = isRect ? nodeOrRect : getNodeRect(nodeOrRect);
			if (!nodeRect) return [];
			return (nodesToIntersect || store().nodes).filter((n) => {
				const internalNode = store().nodeLookup.get(n.id);
				if (!internalNode || !isRect && n.id === nodeOrRect.id) return false;
				const currNodeRect = nodeToRect(internalNode);
				const overlappingArea = getOverlappingArea(currNodeRect, nodeRect);
				return partially && overlappingArea > 0 || overlappingArea >= currNodeRect.width * currNodeRect.height || overlappingArea >= nodeRect.width * nodeRect.height;
			});
		},
		isNodeIntersecting: (nodeOrRect, area, partially = true) => {
			const nodeRect = isRectObject(nodeOrRect) ? nodeOrRect : getNodeRect(nodeOrRect);
			if (!nodeRect) return false;
			const overlappingArea = getOverlappingArea(nodeRect, area);
			return partially && overlappingArea > 0 || overlappingArea >= area.width * area.height || overlappingArea >= nodeRect.width * nodeRect.height;
		},
		deleteElements: async ({ nodes: nodesToRemove = [], edges: edgesToRemove = [] }) => {
			const { nodes: matchingNodes, edges: matchingEdges } = await getElementsToRemove({
				nodesToRemove,
				edgesToRemove,
				nodes: store().nodes,
				edges: store().edges,
				onBeforeDelete: store().onbeforedelete
			});
			if (matchingNodes) store().nodes = run(() => store().nodes).filter((node) => !matchingNodes.some(({ id }) => id === node.id));
			if (matchingEdges) store().edges = run(() => store().edges).filter((edge) => !matchingEdges.some(({ id }) => id === edge.id));
			if (matchingNodes.length > 0 || matchingEdges.length > 0) store().ondelete?.({
				nodes: matchingNodes,
				edges: matchingEdges
			});
			return {
				deletedNodes: matchingNodes,
				deletedEdges: matchingEdges
			};
		},
		screenToFlowPosition: (position, options = { snapToGrid: true }) => {
			if (!store().domNode) return position;
			const _snapGrid = options.snapToGrid ? store().snapGrid : false;
			const { x, y, zoom } = store().viewport;
			const { x: domX, y: domY } = store().domNode.getBoundingClientRect();
			const correctedPosition = {
				x: position.x - domX,
				y: position.y - domY
			};
			return pointToRendererPoint(correctedPosition, [
				x,
				y,
				zoom
			], _snapGrid !== null, _snapGrid || [1, 1]);
		},
		/**
		*
		* @param position
		* @returns
		*/
		flowToScreenPosition: (position) => {
			if (!store().domNode) return position;
			const { x, y, zoom } = store().viewport;
			const { x: domX, y: domY } = store().domNode.getBoundingClientRect();
			const rendererPosition = rendererPointToPoint(position, [
				x,
				y,
				zoom
			]);
			return {
				x: rendererPosition.x + domX,
				y: rendererPosition.y + domY
			};
		},
		toObject: () => {
			return structuredClone({
				nodes: [...store().nodes],
				edges: [...store().edges],
				viewport: { ...store().viewport }
			});
		},
		updateNode,
		updateNodeData: (id, dataUpdate, options) => {
			const node = store().nodeLookup.get(id)?.internals.userNode;
			if (!node) return;
			const nextData = typeof dataUpdate === "function" ? dataUpdate(node) : dataUpdate;
			updateNode(id, (node) => ({
				...node,
				data: options?.replace ? nextData : {
					...node.data,
					...nextData
				}
			}));
		},
		updateEdge,
		getNodesBounds: (nodes) => {
			return getNodesBounds(nodes, {
				nodeLookup: store().nodeLookup,
				nodeOrigin: store().nodeOrigin
			});
		},
		getHandleConnections: ({ type, id, nodeId }) => Array.from(store().connectionLookup.get(`${nodeId}-${type}-${id ?? null}`)?.values() ?? [])
	};
}
function getElements(lookup, ids) {
	const result = [];
	for (const id of ids) {
		const item = lookup.get(id);
		if (item) {
			const element = "internals" in item ? item.internals?.userNode : item;
			result.push(element);
		}
	}
	return result;
}
// node_modules/@xyflow/svelte/dist/lib/components/KeyHandler/KeyHandler.svelte
function KeyHandler($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { store = void 0, selectionKey = "Shift", multiSelectionKey = isMacOs() ? "Meta" : "Control", deleteKey = "Backspace", panActivationKey = " ", zoomActivationKey = isMacOs() ? "Meta" : "Control" } = $$props;
		let { deleteElements } = useSvelteFlow();
		bind_props($$props, { store });
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/ConnectionLine/ConnectionLine.svelte
function ConnectionLine($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { store = void 0, type, containerStyle, style, LineComponent } = $$props;
		let path = derived(() => {
			if (!store.connection.inProgress) return "";
			const pathParams = {
				sourceX: store.connection.from.x,
				sourceY: store.connection.from.y,
				sourcePosition: store.connection.fromPosition,
				targetX: store.connection.to.x,
				targetY: store.connection.to.y,
				targetPosition: store.connection.toPosition
			};
			switch (type) {
				case ConnectionLineType.Bezier: {
					const [path] = getBezierPath(pathParams);
					return path;
				}
				case ConnectionLineType.Straight: {
					const [path] = getStraightPath(pathParams);
					return path;
				}
				case ConnectionLineType.Step:
				case ConnectionLineType.SmoothStep: {
					const [path] = getSmoothStepPath({
						...pathParams,
						borderRadius: type === ConnectionLineType.Step ? 0 : void 0
					});
					return path;
				}
			}
		});
		if (store.connection.inProgress) {
			$$renderer.push(`<!--[0--><svg${attr("width", store.width)}${attr("height", store.height)} class="svelte-flow__connectionline"${attr_style(containerStyle)}><g${attr_class(clsx(["svelte-flow__connection", getConnectionStatus(store.connection.isValid)]))}>`);
			if (LineComponent) {
				$$renderer.push("<!--[0-->");
				if (LineComponent) {
					$$renderer.push("<!--[-->");
					LineComponent($$renderer, {});
					$$renderer.push("<!--]-->");
				} else {
					$$renderer.push("<!--[!-->");
					$$renderer.push("<!--]-->");
				}
			} else $$renderer.push(`<!--[-1--><path${attr("d", path())}${attr_style(style)} fill="none" class="svelte-flow__connection-path"></path>`);
			$$renderer.push(`<!--]--></g></svg>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
		bind_props($$props, { store });
	});
}
// node_modules/@xyflow/svelte/dist/lib/container/Panel/Panel.svelte
function Panel($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { position = "top-right", style, class: className, children, $$slots, $$events, ...rest } = $$props;
		let positionClasses = derived(() => `${position}`.split("-"));
		$$renderer.push(`<div${attributes({
			class: clsx([
				"svelte-flow__panel",
				className,
				...positionClasses()
			]),
			style,
			...rest
		})}>`);
		children?.($$renderer);
		$$renderer.push(`<!----></div>`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/components/Attribution/Attribution.svelte
function Attribution($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { proOptions, position = "bottom-right" } = $$props;
		const link = `https://svelteflow.dev${process.env.NODE_ENV === "production" ? "?utm_source=attribution" : "/attribution"}`;
		if (process.env.NODE_ENV === "development") {}
		if (!proOptions?.hideAttribution) {
			$$renderer.push("<!--[0-->");
			Panel($$renderer, {
				position,
				class: "svelte-flow__attribution",
				"data-message": `Please only hide this attribution when you are subscribed to Svelte Flow Pro: ${link}`,
				children: ($$renderer) => {
					$$renderer.push(`<a${attr("href", link)} target="_blank" rel="noopener noreferrer" aria-label="Svelte Flow attribution">Svelte Flow</a>`);
				},
				$$slots: { default: true }
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/container/SvelteFlow/Wrapper.svelte
function Wrapper($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { width, height, colorMode, domNode = void 0, clientWidth = void 0, clientHeight = void 0, children, rest } = $$props;
		derived(() => rest.id);
		let className = derived(() => rest.class);
		derived(() => rest.nodeTypes);
		derived(() => rest.edgeTypes);
		derived(() => rest.colorMode);
		derived(() => rest.isValidConnection);
		derived(() => rest.onmove);
		derived(() => rest.onmovestart);
		derived(() => rest.onmoveend);
		derived(() => rest.onflowerror);
		derived(() => rest.ondelete);
		derived(() => rest.onbeforedelete);
		derived(() => rest.onbeforeconnect);
		derived(() => rest.onconnect);
		derived(() => rest.onconnectstart);
		derived(() => rest.onconnectend);
		derived(() => rest.onbeforereconnect);
		derived(() => rest.onreconnect);
		derived(() => rest.onreconnectstart);
		derived(() => rest.onreconnectend);
		derived(() => rest.onclickconnectstart);
		derived(() => rest.onclickconnectend);
		derived(() => rest.oninit);
		derived(() => rest.onselectionchange);
		derived(() => rest.onselectiondragstart);
		derived(() => rest.onselectiondrag);
		derived(() => rest.onselectiondragstop);
		derived(() => rest.onselectionstart);
		derived(() => rest.onselectionend);
		derived(() => rest.clickConnect);
		derived(() => rest.fitView);
		derived(() => rest.fitViewOptions);
		derived(() => rest.nodeOrigin);
		derived(() => rest.nodeDragThreshold);
		derived(() => rest.connectionDragThreshold);
		derived(() => rest.minZoom);
		derived(() => rest.maxZoom);
		derived(() => rest.initialViewport);
		derived(() => rest.connectionRadius);
		derived(() => rest.connectionMode);
		derived(() => rest.selectionMode);
		derived(() => rest.selectNodesOnDrag);
		derived(() => rest.snapGrid);
		derived(() => rest.defaultMarkerColor);
		derived(() => rest.translateExtent);
		derived(() => rest.nodeExtent);
		derived(() => rest.onlyRenderVisibleElements);
		derived(() => rest.autoPanOnConnect);
		derived(() => rest.autoPanOnNodeDrag);
		derived(() => rest.colorModeSSR);
		derived(() => rest.defaultEdgeOptions);
		derived(() => rest.elevateNodesOnSelect);
		derived(() => rest.elevateEdgesOnSelect);
		derived(() => rest.nodesDraggable);
		derived(() => rest.autoPanOnNodeFocus);
		derived(() => rest.nodesConnectable);
		derived(() => rest.elementsSelectable);
		derived(() => rest.nodesFocusable);
		derived(() => rest.edgesFocusable);
		derived(() => rest.disableKeyboardA11y);
		derived(() => rest.noDragClass);
		derived(() => rest.noPanClass);
		derived(() => rest.noWheelClass);
		derived(() => rest.ariaLabelConfig);
		derived(() => rest.autoPanSpeed);
		derived(() => rest.panOnScrollSpeed);
		derived(() => rest.zIndexMode);
		derived(() => rest.autoPanOnSelection);
		let divAttributes = derived(() => exclude_from_object(rest, [
			"id",
			"class",
			"nodeTypes",
			"edgeTypes",
			"colorMode",
			"isValidConnection",
			"onmove",
			"onmovestart",
			"onmoveend",
			"onflowerror",
			"ondelete",
			"onbeforedelete",
			"onbeforeconnect",
			"onconnect",
			"onconnectstart",
			"onconnectend",
			"onbeforereconnect",
			"onreconnect",
			"onreconnectstart",
			"onreconnectend",
			"onclickconnectstart",
			"onclickconnectend",
			"oninit",
			"onselectionchange",
			"onselectiondragstart",
			"onselectiondrag",
			"onselectiondragstop",
			"onselectionstart",
			"onselectionend",
			"clickConnect",
			"fitView",
			"fitViewOptions",
			"nodeOrigin",
			"nodeDragThreshold",
			"connectionDragThreshold",
			"minZoom",
			"maxZoom",
			"initialViewport",
			"connectionRadius",
			"connectionMode",
			"selectionMode",
			"selectNodesOnDrag",
			"snapGrid",
			"defaultMarkerColor",
			"translateExtent",
			"nodeExtent",
			"onlyRenderVisibleElements",
			"autoPanOnConnect",
			"autoPanOnNodeDrag",
			"colorModeSSR",
			"defaultEdgeOptions",
			"elevateNodesOnSelect",
			"elevateEdgesOnSelect",
			"nodesDraggable",
			"autoPanOnNodeFocus",
			"nodesConnectable",
			"elementsSelectable",
			"nodesFocusable",
			"edgesFocusable",
			"disableKeyboardA11y",
			"noDragClass",
			"noPanClass",
			"noWheelClass",
			"ariaLabelConfig",
			"autoPanSpeed",
			"panOnScrollSpeed",
			"zIndexMode",
			"autoPanOnSelection"
		]));
		$$renderer.push(`<div${attributes({
			class: clsx([
				"svelte-flow",
				"svelte-flow__container",
				colorMode,
				className()
			]),
			"data-testid": "svelte-flow__wrapper",
			role: "application",
			...divAttributes()
		}, "svelte-mkap6j", void 0, {
			width: toPxString(width),
			height: toPxString(height)
		})}>`);
		children?.($$renderer);
		$$renderer.push(`<!----></div>`);
		bind_props($$props, {
			domNode,
			clientWidth,
			clientHeight
		});
	});
}
// node_modules/@xyflow/svelte/dist/lib/container/SvelteFlow/SvelteFlow.svelte
function SvelteFlow($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { width, height, proOptions, selectionKey, deleteKey, panActivationKey, multiSelectionKey, zoomActivationKey, paneClickDistance = 1, nodeClickDistance = 1, onmovestart, onmoveend, onmove, oninit, onnodeclick, onnodecontextmenu, onnodedrag, onnodedragstart, onnodedragstop, onnodepointerenter, onnodepointermove, onnodepointerleave, onselectionclick, onselectioncontextmenu, onselectionstart, onselectionend, onedgeclick, onedgecontextmenu, onedgepointerenter, onedgepointerleave, onpaneclick, onpanecontextmenu, panOnScrollMode = PanOnScrollMode.Free, preventScrolling = true, zoomOnScroll = true, zoomOnDoubleClick = true, zoomOnPinch = true, panOnScroll = false, panOnScrollSpeed = .5, panOnDrag = true, selectionOnDrag = false, autoPanOnSelection = true, connectionLineComponent, connectionLineStyle, connectionLineContainerStyle, connectionLineType = ConnectionLineType.Bezier, attributionPosition, children, nodes = [], edges = [], viewport = void 0, $$slots, $$events, ...props } = $$props;
		let store = createStore({
			props,
			width,
			height,
			get nodes() {
				return nodes;
			},
			set nodes(newNodes) {
				nodes = newNodes;
			},
			get edges() {
				return edges;
			},
			set edges(newEdges) {
				edges = newEdges;
			},
			get viewport() {
				return viewport;
			},
			set viewport(newViewport) {
				viewport = newViewport;
			}
		});
		const providerContext = getContext(key);
		if (providerContext && providerContext.setStore) providerContext.setStore(store);
		setContext(key, {
			provider: false,
			getStore() {
				return store;
			}
		});
		onDestroy(() => {
			providerContext?.setStore(createStore({
				width: 0,
				height: 0,
				nodes: [],
				edges: [],
				props: {}
			}));
		});
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			Wrapper($$renderer, {
				colorMode: store.colorMode,
				width,
				height,
				rest: props,
				get domNode() {
					return store.domNode;
				},
				set domNode($$value) {
					store.domNode = $$value;
					$$settled = false;
				},
				get clientWidth() {
					return store.width;
				},
				set clientWidth($$value) {
					store.width = $$value;
					$$settled = false;
				},
				get clientHeight() {
					return store.height;
				},
				set clientHeight($$value) {
					store.height = $$value;
					$$settled = false;
				},
				children: ($$renderer) => {
					KeyHandler($$renderer, {
						selectionKey,
						deleteKey,
						panActivationKey,
						multiSelectionKey,
						zoomActivationKey,
						get store() {
							return store;
						},
						set store($$value) {
							store = $$value;
							$$settled = false;
						}
					});
					$$renderer.push(`<!----> `);
					Zoom($$renderer, {
						panOnScrollMode,
						preventScrolling,
						zoomOnScroll,
						zoomOnDoubleClick,
						zoomOnPinch,
						panOnScroll,
						panOnScrollSpeed,
						panOnDrag,
						paneClickDistance,
						selectionOnDrag,
						onmovestart,
						onmove,
						onmoveend,
						oninit,
						get store() {
							return store;
						},
						set store($$value) {
							store = $$value;
							$$settled = false;
						},
						children: ($$renderer) => {
							Pane($$renderer, {
								onpaneclick,
								onpanecontextmenu,
								onselectionstart,
								onselectionend,
								panOnDrag,
								paneClickDistance,
								selectionOnDrag,
								autoPanOnSelection,
								get store() {
									return store;
								},
								set store($$value) {
									store = $$value;
									$$settled = false;
								},
								children: ($$renderer) => {
									Viewport($$renderer, {
										get store() {
											return store;
										},
										set store($$value) {
											store = $$value;
											$$settled = false;
										},
										children: ($$renderer) => {
											$$renderer.push(`<div class="svelte-flow__viewport-back svelte-flow__container"></div> `);
											EdgeRenderer($$renderer, {
												onedgeclick,
												onedgecontextmenu,
												onedgepointerenter,
												onedgepointerleave,
												get store() {
													return store;
												},
												set store($$value) {
													store = $$value;
													$$settled = false;
												}
											});
											$$renderer.push(`<!----> <div class="svelte-flow__edge-labels svelte-flow__container"></div> `);
											ConnectionLine($$renderer, {
												type: connectionLineType,
												LineComponent: connectionLineComponent,
												containerStyle: connectionLineContainerStyle,
												style: connectionLineStyle,
												get store() {
													return store;
												},
												set store($$value) {
													store = $$value;
													$$settled = false;
												}
											});
											$$renderer.push(`<!----> `);
											NodeRenderer($$renderer, {
												nodeClickDistance,
												onnodeclick,
												onnodecontextmenu,
												onnodepointerenter,
												onnodepointermove,
												onnodepointerleave,
												onnodedrag,
												onnodedragstart,
												onnodedragstop,
												get store() {
													return store;
												},
												set store($$value) {
													store = $$value;
													$$settled = false;
												}
											});
											$$renderer.push(`<!----> `);
											NodeSelection($$renderer, {
												onselectionclick,
												onselectioncontextmenu,
												onnodedrag,
												onnodedragstart,
												onnodedragstop,
												get store() {
													return store;
												},
												set store($$value) {
													store = $$value;
													$$settled = false;
												}
											});
											$$renderer.push(`<!----> <div class="svelte-flow__viewport-front svelte-flow__container"></div>`);
										},
										$$slots: { default: true }
									});
									$$renderer.push(`<!----> `);
									Selection($$renderer, {
										isVisible: !!(store.selectionRect && store.selectionRectMode === "user"),
										width: store.selectionRect?.width,
										height: store.selectionRect?.height,
										x: store.selectionRect?.x,
										y: store.selectionRect?.y
									});
									$$renderer.push(`<!---->`);
								},
								$$slots: { default: true }
							});
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----> `);
					Attribution($$renderer, {
						proOptions,
						position: attributionPosition
					});
					$$renderer.push(`<!----> `);
					A11yDescriptions($$renderer, { store });
					$$renderer.push(`<!----> `);
					children?.($$renderer);
					$$renderer.push(`<!---->`);
				},
				$$slots: { default: true }
			});
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		bind_props($$props, {
			nodes,
			edges,
			viewport
		});
	});
}
// node_modules/@xyflow/svelte/dist/lib/plugins/Background/types.js
var BackgroundVariant;
(function(BackgroundVariant) {
	BackgroundVariant["Lines"] = "lines";
	BackgroundVariant["Dots"] = "dots";
	BackgroundVariant["Cross"] = "cross";
})(BackgroundVariant || (BackgroundVariant = {}));
// node_modules/@xyflow/svelte/dist/lib/plugins/Background/DotPattern.svelte
function DotPattern($$renderer, $$props) {
	let { radius, class: className } = $$props;
	$$renderer.push(`<circle${attr("cx", radius)}${attr("cy", radius)}${attr("r", radius)}${attr_class(clsx([
		"svelte-flow__background-pattern",
		"dots",
		className
	]))}></circle>`);
}
// node_modules/@xyflow/svelte/dist/lib/plugins/Background/LinePattern.svelte
function LinePattern($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { lineWidth, dimensions, variant, class: className } = $$props;
		$$renderer.push(`<path${attr("stroke-width", lineWidth)}${attr("d", `M${dimensions[0] / 2} 0 V${dimensions[1]} M0 ${dimensions[1] / 2} H${dimensions[0]}`)}${attr_class(clsx([
			"svelte-flow__background-pattern",
			variant,
			className
		]))}></path>`);
	});
}
// node_modules/@xyflow/svelte/dist/lib/plugins/Background/Background.svelte
var defaultSize = {
	[BackgroundVariant.Dots]: 1,
	[BackgroundVariant.Lines]: 1,
	[BackgroundVariant.Cross]: 6
};
function Background($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { id, variant = BackgroundVariant.Dots, gap = 20, size, lineWidth = 1, bgColor, patternColor, patternClass, class: className } = $$props;
		let store = derived(useStore);
		let isDots = derived(() => variant === BackgroundVariant.Dots);
		let isCross = derived(() => variant === BackgroundVariant.Cross);
		let gapXY = derived(() => Array.isArray(gap) ? gap : [gap, gap]);
		let patternId = derived(() => `background-pattern-${store().flowId}-${id ?? ""}`);
		let scaledGap = derived(() => [gapXY()[0] * store().viewport.zoom || 1, gapXY()[1] * store().viewport.zoom || 1]);
		let scaledSize = derived(() => (size ?? defaultSize[variant]) * store().viewport.zoom);
		let patternDimensions = derived(() => isCross() ? [scaledSize(), scaledSize()] : scaledGap());
		let patternOffset = derived(() => isDots() ? [scaledSize() / 2, scaledSize() / 2] : [patternDimensions()[0] / 2, patternDimensions()[1] / 2]);
		$$renderer.push(`<svg${attr_class(clsx([
			"svelte-flow__background",
			"svelte-flow__container",
			className
		]))} data-testid="svelte-flow__background"${attr_style("", {
			"--xy-background-color-props": bgColor,
			"--xy-background-pattern-color-props": patternColor
		})}><pattern${attr("id", patternId())}${attr("x", store().viewport.x % scaledGap()[0])}${attr("y", store().viewport.y % scaledGap()[1])}${attr("width", scaledGap()[0])}${attr("height", scaledGap()[1])} patternUnits="userSpaceOnUse"${attr("patternTransform", `translate(-${patternOffset()[0]},-${patternOffset()[1]})`)}>`);
		if (isDots()) {
			$$renderer.push("<!--[0-->");
			DotPattern($$renderer, {
				radius: scaledSize() / 2,
				class: patternClass
			});
		} else {
			$$renderer.push("<!--[-1-->");
			LinePattern($$renderer, {
				dimensions: patternDimensions(),
				variant,
				lineWidth,
				class: patternClass
			});
		}
		$$renderer.push(`<!--]--></pattern><rect x="0" y="0" width="100%" height="100%"${attr("fill", `url(#${patternId()})`)}></rect></svg>`);
	});
}
// src/lib/components/editor/MindBlockNode.svelte
function MindBlockNode($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data, selected } = $$props;
		const block = derived(() => data.block);
		const depth = derived(() => typeof data.depth === "number" ? data.depth : block().parentId === null ? 0 : 1);
		const blockScale = derived(() => typeof data.blockScale === "number" ? data.blockScale : depth() <= 0 ? 2 : depth() === 1 ? 1.3 : .9);
		const depthClass = derived(() => depth() <= 0 ? "is-root" : depth() === 1 ? "is-child" : "is-grandchild");
		const borderStyle = derived(() => block().style.borderWidth === 0 ? "none" : "solid");
		$$renderer.push(`<div${attr_class(`mind-block ${depthClass()}`, "svelte-11tawtd", {
			"selected": selected,
			"editing": false
		})} role="button"${attr("tabindex", -1)}${attr("aria-label", `Bloco ${stringify(block().text)}`)}${attr("data-depth", depth())}${attr_style("", {
			"background-color": block().style.backgroundColor,
			color: block().style.textColor,
			"border-color": block().style.borderColor,
			"border-width": `${stringify(block().style.borderWidth)}px`,
			"border-style": borderStyle(),
			"--block-scale": blockScale()
		})}>`);
		$$renderer.push(`<!--[-1--><span class="block-text svelte-11tawtd">${escape_html(block().text)}</span>`);
		$$renderer.push(`<!--]--> `);
		Handle($$renderer, {
			id: "target-left",
			type: "target",
			position: Position$1.Left,
			class: "edge-handle"
		});
		$$renderer.push(`<!----> `);
		Handle($$renderer, {
			id: "source-right",
			type: "source",
			position: Position$1.Right,
			class: "edge-handle"
		});
		$$renderer.push(`<!----> `);
		Handle($$renderer, {
			id: "target-right",
			type: "target",
			position: Position$1.Right,
			class: "edge-handle"
		});
		$$renderer.push(`<!----> `);
		Handle($$renderer, {
			id: "source-left",
			type: "source",
			position: Position$1.Left,
			class: "edge-handle"
		});
		$$renderer.push(`<!----> `);
		Handle($$renderer, {
			id: "target-top",
			type: "target",
			position: Position$1.Top,
			class: "edge-handle"
		});
		$$renderer.push(`<!----> `);
		Handle($$renderer, {
			id: "source-bottom",
			type: "source",
			position: Position$1.Bottom,
			class: "edge-handle"
		});
		$$renderer.push(`<!----> `);
		Handle($$renderer, {
			id: "target-bottom",
			type: "target",
			position: Position$1.Bottom,
			class: "edge-handle"
		});
		$$renderer.push(`<!----> `);
		Handle($$renderer, {
			id: "source-top",
			type: "source",
			position: Position$1.Top,
			class: "edge-handle"
		});
		$$renderer.push(`<!----> `);
		if (selected) {
			$$renderer.push(`<!--[0--><button type="button" class="add-btn add-child nodrag svelte-11tawtd" title="Adicionar filho (Tab)" aria-label="Adicionar bloco filho">`);
			Plus($$renderer, { size: 14 });
			$$renderer.push(`<!----></button> `);
			if (block().parentId) {
				$$renderer.push(`<!--[0--><button type="button" class="add-btn add-sibling nodrag svelte-11tawtd" title="Adicionar irmão (Enter)" aria-label="Adicionar bloco irmão">`);
				Plus($$renderer, { size: 14 });
				$$renderer.push(`<!----></button>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/lib/utils/canvas-edges.ts
function sameIdList(a, b) {
	if (a.length !== b.length) return false;
	return a.every((id) => b.includes(id));
}
// src/lib/components/editor/MindMapCanvas.svelte
function MindMapCanvas($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { onTogglePanel, isPanelOpen } = $$props;
		let nodes = getNodes();
		let edges = getEdges();
		let undoAvailable = canUndo();
		let redoAvailable = canRedo();
		const nodeTypes = { mindBlock: MindBlockNode };
		const snapGrid = [10, 10];
		function handleCanvasContextMenu(event) {
			if (event instanceof MouseEvent) event.preventDefault();
			else event.event.preventDefault();
		}
		function handlePaneClick() {
			deselect();
		}
		function handleSelectionChange(params) {
			const incomingIds = params.nodes.map((node) => node.id);
			if (incomingIds.length === 0) {
				if (getSelectedIds().length > 0) deselect();
				return;
			}
			if (sameIdList(incomingIds, getSelectedIds())) return;
			if (incomingIds.length > 1) {
				selectBlocks(incomingIds);
				return;
			}
			const first = incomingIds[0];
			if (first !== getSelectedId()) selectBlock(first);
		}
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<div class="canvas-wrapper svelte-4w3wxg"><div class="history-toolbar svelte-4w3wxg" role="toolbar" aria-label="Desfazer e refazer"><button type="button" class="toolbar-button svelte-4w3wxg" title="Desfazer (Ctrl+Z)" aria-label="Desfazer (Ctrl+Z)"${attr("disabled", !undoAvailable, true)}>`);
			Undo_2($$renderer, { size: 16 });
			$$renderer.push(`<!----></button> <button type="button" class="toolbar-button svelte-4w3wxg" title="Refazer (Ctrl+Shift+Z)" aria-label="Refazer (Ctrl+Shift+Z)"${attr("disabled", !redoAvailable, true)}>`);
			Redo_2($$renderer, { size: 16 });
			$$renderer.push(`<!----></button></div> <button type="button" class="layout-button svelte-4w3wxg"${attr("aria-expanded", isPanelOpen)} aria-controls="properties-panel">`);
			Layout_template($$renderer, { size: 16 });
			$$renderer.push(`<!----> <span>Layout</span></button> `);
			SvelteFlow($$renderer, {
				nodeTypes,
				fitView: true,
				minZoom: .2,
				maxZoom: 2,
				snapGrid,
				zoomOnDoubleClick: false,
				zoomOnScroll: true,
				panOnScroll: false,
				selectionOnDrag: true,
				deleteKey: null,
				panOnDrag: [0, 1],
				onselectionchange: handleSelectionChange,
				onpaneclick: handlePaneClick,
				onpanecontextmenu: handleCanvasContextMenu,
				onnodecontextmenu: handleCanvasContextMenu,
				onedgecontextmenu: handleCanvasContextMenu,
				onselectioncontextmenu: handleCanvasContextMenu,
				get nodes() {
					return nodes;
				},
				set nodes($$value) {
					nodes = $$value;
					$$settled = false;
				},
				get edges() {
					return edges;
				},
				set edges($$value) {
					edges = $$value;
					$$settled = false;
				},
				children: ($$renderer) => {
					Background($$renderer, {
						variant: BackgroundVariant.Dots,
						gap: 20,
						size: 1
					});
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
export { MindMapCanvas as default };

//# sourceMappingURL=MindMapCanvas.js.map