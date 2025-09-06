"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignChildren = AssignChildren;
function AssignChildren(fn) {
    return function (target, propertyKey, descriptor) {
        const original = descriptor.value;
        descriptor.value = function (...args) {
            const childrenArray = original.apply(this, args);
            this.children = new Map();
            childrenArray.forEach((child, index) => {
                const key = `${child.constructor.name}_${index}`;
                child.parent = this;
                this.children.set(key, child);
            });
            if (fn)
                fn.call(this);
            return Array.from(this.children.values());
        };
    };
}
