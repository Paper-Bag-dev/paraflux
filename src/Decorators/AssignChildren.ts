import { Node, SuperNode } from "../core";

export function AssignChildren(fn?: () => void) {
  return function <
    T extends Node | SuperNode
  >(
    target: Object,
    propertyKey: string | symbol,
    descriptor: TypedPropertyDescriptor<(...args: any[]) => (Node | SuperNode)[]>
  ): void {
    const original = descriptor.value!;

    descriptor.value = function (this: T, ...args: any[]) {
      const childrenArray = original.apply(this, args);

      this.children = new Map();

      childrenArray.forEach((child, index) => {
        const key = `${child.constructor.name}_${index}`;
        child.parent = this;
        this.children.set(key, child);
      });

      if (fn) fn.call(this);

      return Array.from(this.children.values());
    };
  };
}
