import Node from "../core/Nodes/Node";
import SuperNode from "../core/Nodes/SuperNodes";

export function execTreeNaive(node: Node | SuperNode, incomingInputs: Record<string, any> = {}) {
    try {
    node.inputs = { ...incomingInputs };
    console.log("Running node:", node.constructor.name, "code?", node.code);
console.log("Children:", node.children?.size);

    let result: Record<string, any> = {};
    if (typeof node.code === "function") {
        result = node.code?.call(node) || {};
    }

    node.outputs = { ...result };

    const nextInputs = { ...node.outputs };

    if (node.children && node.children.size > 0) {
        for (const [key, child] of node.children) {
            execTreeNaive(child, nextInputs);
        }
    }
    } catch (error) {
        console.log("Error while running your application. Wrong Code/ Invalid Childrens., ", error);
    }
}
