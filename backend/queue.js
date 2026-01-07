/**
 * Queue Data Structure Implementation
 * FIFO (First In First Out) principle
 */
export class Queue {
  constructor() {
    this.items = [];
  }

  /**
   * Menambahkan elemen ke belakang queue
   * Time Complexity: O(1)
   */
  enqueue(element) {
    this.items.push(element);
    return {
      success: true,
      message: `Item ditambahkan ke queue`,
      totalItems: this.items.length
    };
  }

  /**
   * Menghapus dan mengembalikan elemen dari depan queue
   * Time Complexity: O(n) - shift() adalah O(n)
   */
  dequeue() {
    if (this.isEmpty()) {
      return {
        success: false,
        message: 'Queue kosong',
        data: null
      };
    }
    const dequeuedItem = this.items.shift();
    return {
      success: true,
      message: 'Item berhasil diambil dari queue',
      data: dequeuedItem,
      totalItems: this.items.length
    };
  }

  /**
   * Melihat elemen di depan queue tanpa menghapusnya
   * Time Complexity: O(1)
   */
  front() {
    if (this.isEmpty()) {
      return {
        success: false,
        message: 'Queue kosong',
        data: null
      };
    }
    return {
      success: true,
      message: 'Data depan queue',
      data: this.items[0]
    };
  }

  /**
   * Melihat elemen di belakang queue tanpa menghapusnya
   * Time Complexity: O(1)
   */
  rear() {
    if (this.isEmpty()) {
      return {
        success: false,
        message: 'Queue kosong',
        data: null
      };
    }
    return {
      success: true,
      message: 'Data belakang queue',
      data: this.items[this.items.length - 1]
    };
  }

  /**
   * Mengecek apakah queue kosong
   * Time Complexity: O(1)
   */
  isEmpty() {
    return this.items.length === 0;
  }

  /**
   * Mendapatkan jumlah elemen dalam queue
   * Time Complexity: O(1)
   */
  size() {
    return this.items.length;
  }

  /**
   * Melihat semua elemen dalam queue
   * Time Complexity: O(1)
   */
  print() {
    return {
      success: true,
      message: 'Semua item dalam queue',
      items: [...this.items],
      totalItems: this.items.length
    };
  }

  /**
   * Menghapus semua elemen dari queue
   * Time Complexity: O(1)
   */
  clear() {
    const count = this.items.length;
    this.items = [];
    return {
      success: true,
      message: `Queue dikosongkan (${count} item dihapus)`,
      totalItems: 0
    };
  }

  /**
   * Mencari elemen berdasarkan kondisi
   * Time Complexity: O(n)
   */
  find(predicate) {
    const foundItem = this.items.find(predicate);
    return {
      success: foundItem ? true : false,
      message: foundItem ? 'Item ditemukan' : 'Item tidak ditemukan',
      data: foundItem || null
    };
  }

  /**
   * Menghapus elemen tertentu dari queue
   * Time Complexity: O(n)
   */
  remove(predicate) {
    const initialLength = this.items.length;
    this.items = this.items.filter(item => !predicate(item));
    const removedCount = initialLength - this.items.length;
    
    return {
      success: removedCount > 0,
      message: `${removedCount} item dihapus dari queue`,
      totalItems: this.items.length,
      removedCount
    };
  }
}

/**
 * Priority Queue Implementation
 * Item dengan priority tinggi diproses lebih dulu
 */
export class PriorityQueue {
  constructor() {
    this.items = [];
  }

  /**
   * Menambahkan elemen dengan prioritas
   * Priority: 1 = tertinggi, 5 = terendah
   * Time Complexity: O(n)
   */
  enqueue(element, priority = 3) {
    const queueElement = { element, priority };

    if (this.isEmpty()) {
      this.items.push(queueElement);
    } else {
      let added = false;
      for (let i = 0; i < this.items.length; i++) {
        if (queueElement.priority < this.items[i].priority) {
          this.items.splice(i, 0, queueElement);
          added = true;
          break;
        }
      }
      if (!added) {
        this.items.push(queueElement);
      }
    }

    return {
      success: true,
      message: `Item dengan priority ${priority} ditambahkan`,
      totalItems: this.items.length
    };
  }

  /**
   * Menghapus elemen dengan prioritas tertinggi
   * Time Complexity: O(1)
   */
  dequeue() {
    if (this.isEmpty()) {
      return {
        success: false,
        message: 'Queue kosong',
        data: null
      };
    }
    const dequeuedItem = this.items.shift();
    return {
      success: true,
      message: 'Item dengan prioritas tertinggi diambil',
      data: dequeuedItem.element,
      priority: dequeuedItem.priority,
      totalItems: this.items.length
    };
  }

  /**
   * Melihat elemen dengan prioritas tertinggi
   * Time Complexity: O(1)
   */
  front() {
    if (this.isEmpty()) {
      return {
        success: false,
        message: 'Queue kosong',
        data: null
      };
    }
    return {
      success: true,
      message: 'Item dengan prioritas tertinggi',
      data: this.items[0].element,
      priority: this.items[0].priority
    };
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }

  print() {
    return {
      success: true,
      message: 'Semua item dalam priority queue',
      items: this.items,
      totalItems: this.items.length
    };
  }

  clear() {
    const count = this.items.length;
    this.items = [];
    return {
      success: true,
      message: `Priority Queue dikosongkan (${count} item dihapus)`,
      totalItems: 0
    };
  }
}

/**
 * Circular Queue Implementation
 * Digunakan untuk buffer dengan ukuran tetap
 */
export class CircularQueue {
  constructor(capacity = 10) {
    this.items = new Array(capacity);
    this.capacity = capacity;
    this.front = 0;
    this.rear = -1;
    this.count = 0;
  }

  /**
   * Menambahkan elemen ke circular queue
   * Time Complexity: O(1)
   */
  enqueue(element) {
    if (this.count === this.capacity) {
      return {
        success: false,
        message: 'Circular Queue penuh',
        totalItems: this.count
      };
    }

    this.rear = (this.rear + 1) % this.capacity;
    this.items[this.rear] = element;
    this.count++;

    return {
      success: true,
      message: 'Item ditambahkan ke circular queue',
      totalItems: this.count
    };
  }

  /**
   * Menghapus elemen dari circular queue
   * Time Complexity: O(1)
   */
  dequeue() {
    if (this.count === 0) {
      return {
        success: false,
        message: 'Circular Queue kosong',
        data: null
      };
    }

    const dequeuedItem = this.items[this.front];
    this.front = (this.front + 1) % this.capacity;
    this.count--;

    return {
      success: true,
      message: 'Item berhasil diambil',
      data: dequeuedItem,
      totalItems: this.count
    };
  }

  front() {
    if (this.count === 0) {
      return {
        success: false,
        message: 'Circular Queue kosong',
        data: null
      };
    }
    return {
      success: true,
      data: this.items[this.front]
    };
  }

  isEmpty() {
    return this.count === 0;
  }

  isFull() {
    return this.count === this.capacity;
  }

  size() {
    return this.count;
  }

  print() {
    if (this.count === 0) {
      return {
        success: true,
        message: 'Circular Queue kosong',
        items: [],
        totalItems: 0
      };
    }

    const items = [];
    for (let i = 0; i < this.count; i++) {
      items.push(this.items[(this.front + i) % this.capacity]);
    }

    return {
      success: true,
      message: 'Semua item dalam circular queue',
      items: items,
      totalItems: this.count,
      capacity: this.capacity
    };
  }

  clear() {
    this.items = new Array(this.capacity);
    this.front = 0;
    this.rear = -1;
    this.count = 0;

    return {
      success: true,
      message: 'Circular Queue dikosongkan',
      totalItems: 0
    };
  }
}
