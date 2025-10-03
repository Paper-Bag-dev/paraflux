"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const types_1 = require("../../types");
class Node {
    __type = types_1.type.Node;
    inputs;
    createdAt = new Date();
    outputs = {};
    children = new Map();
    parent = null;
    constructor(inputs) {
        this.inputs = inputs ?? {};
    }
    static createNode(props, ...children) {
        const instantiatedNodes = children.map((child) => {
            const childInst = new child(props ?? {});
            childInst.render();
            return childInst;
        });
        return instantiatedNodes;
    }
    output() {
        const output = {};
        for (const key in this.outputs) {
            if (this.outputs.hasOwnProperty(key)) {
                output[key] = this.outputs[key];
            }
        }
        return output;
    }
    object() {
        return {
            refName: this.constructor.name,
            type: this.__type,
            children: this.children
        };
    }
}
exports.default = Node;
