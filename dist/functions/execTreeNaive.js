"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.execTreeNaive = execTreeNaive;
const SuperNodes_1 = __importDefault(require("../core/Nodes/SuperNodes"));
const aliveSuperNodes = new Set();
function execTreeNaive(node, incomingInputs = {}) {
    try {
        node.inputs = { ...incomingInputs };
        let result = {};
        if (typeof node.code === "function") {
            result = node.code?.call(node) || {};
        }
        node.outputs = { ...result };
        const nextInputs = { ...node.outputs };
        if (node instanceof SuperNodes_1.default) {
            aliveSuperNodes.add(node);
        }
        if (node.children && node.children.size > 0) {
            for (const [key, child] of node.children) {
                execTreeNaive(child, nextInputs);
            }
        }
    }
    catch (error) {
        console.log("Error while running your application. Wrong Code/ Invalid Childrens., ", error);
    }
}
