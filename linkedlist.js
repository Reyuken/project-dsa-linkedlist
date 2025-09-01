class Node {
    constructor(value = null, nextNode = null) {
        this.value = value;
        this.nextNode = nextNode;
    }

}

class LinkedList {
    constructor(head = null) {
        this.head = head;
    }

    append(value) {
        let newNode = new Node(value);
        if (this.head === null) {
            this.head = newNode;
            return;
        }
        let pointer = this.head;
        while (pointer.nextNode) {
            pointer = pointer.nextNode;
        }
        pointer.nextNode = newNode;
    }

    prepend(value) {
        this.head = new Node(value, this.head);
    }

    size() {
        let pointer = this.head;
        let counter = 0;
        while (pointer) {
            counter++;
            pointer = pointer.nextNode;
        }
        return counter;
    }

    head() {
        return this.head;
    }

    tail() {
        if (!this.head) return null;
        let pointer = this.head;
        while (pointer.nextNode) {
            pointer = pointer.nextNode;
        }
        return pointer;
    }

    at(index) {
        if (index < 0) return null;
        let pointer = this.head;
        let counter = 0;
        while (pointer && (counter < index)) {
            counter++;
            pointer = pointer.nextNode;
        }
        return pointer || null;
    }

    pop() {
        if (!this.head) return null;
        if (!this.head.nextNode) {
            const node = this.head;
            this.head = null;
            return node;
        }
        let pointer = this.head;
        while (pointer.nextNode.nextNode) {
            pointer = pointer.nextNode;
        }
        const node = pointer.nextNode;
        pointer.nextNode = null;
        return node;
    }

    contains(value) {
        let pointer = this.head;
        while (pointer) {
            if (pointer.value === value) {
                return true;
            }
            pointer = pointer.nextNode;
        }
        return false;
    }
    
    find(value) {
        let pointer = this.head;
        let index = 0;
        while (pointer) {
            if (pointer.value === value) {
                return index;
            }
            pointer = pointer.nextNode;
            index++;
        }
        return null;
    } 

    toString() {
        if (!this.head) {
            console.log("null");
            return;
        } 
        let pointer = this.head;
        let linkString = "";
        while (pointer) {
            linkString += `(${pointer.value.toString()}) -> `;
            pointer = pointer.nextNode;
        }
        console.log (linkString + "null");
    }
}