class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null; 
    this.size = 0;    
  }

  // Метод для добавления элемента в конец списка
  add(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next) {
        current = current.next;
      }
      current.next = newNode;
    }
    this.size++;
  }

  // Метод для добавления элемента по индексу
  addAt(index, data) {
    if (index < 0 || index > this.size) {
      console.error("Недопустимый индекс");
      return;
    }

    const newNode = new Node(data);
    if (index === 0) {
      newNode.next = this.head;
      this.head = newNode;
    } else {
      let previous = this.head;
      for (let i = 0; i < index - 1; i++) {
        previous = previous.next;
      }
      newNode.next = previous.next;
      previous.next = newNode;
    }
    this.size++;
  }

  // Метод для удаления элемента по индексу
  removeAt(index) {
    if (index < 0 || index >= this.size) {
      console.error("Недопустимый индекс");
      return null;
    }

    let removedNode = null;
    if (index === 0) {
      removedNode = this.head;
      this.head = this.head.next;
    } else {
      let previous = this.head;
      for (let i = 0; i < index - 1; i++) {
        previous = previous.next;
      }
      removedNode = previous.next;
      previous.next = removedNode.next;
    }
    this.size--;
    return removedNode.data;
  }

  // Метод для удаления первого вхождения элемента по значению
  remove(data) {
    if (!this.head) {
      return false;
    }

    if (this.head.data === data) {
      this.head = this.head.next;
      this.size--;
      return true;
    }

    let current = this.head;
    let previous = null;
    while (current && current.data !== data) {
      previous = current;
      current = current.next;
    }

    if (current) {
      previous.next = current.next;
      this.size--;
      return true;
    }
    return false; // Элемент не найден
  }

  // Метод для поиска индекса первого вхождения элемента
  indexOf(data) {
    let current = this.head;
    let index = 0;
    while (current) {
      if (current.data === data) {
        return index;
      }
      current = current.next;
      index++;
    }
    return -1; // Элемент не найден
  }

  // Метод для вывода списка (для отладки)
  print() {
    let current = this.head;
    let listStr = "";
    while (current) {
      listStr += current.data + " -> ";
      current = current.next;
    }
    console.log(listStr + "NULL");
  }
}

const linkedList = new LinkedList ();
linkedList.add(55);
linkedList.add(9);
linkedList.add(888);
linkedList.add(5005);
linkedList.add(77);
linkedList.add(444444444);
linkedList.add(1);
linkedList.add(1);
linkedList.add(2);
linkedList.add(3);
console.log (linkedList);
linkedList.print();
linkedList.addAt(2,100000);
console.log (linkedList);
linkedList.print();
linkedList.removeAt(6);
console.log (linkedList);
linkedList.print();
linkedList.remove(1);
console.log (linkedList);
linkedList.print();
console.log (linkedList.indexOf(5005));