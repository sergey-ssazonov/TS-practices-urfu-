class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  size(): number {
    return this.items.length;
  }
}

type TComparator<T> = (a: T, b: T) => number;

class HanoiTower<T = number> {
  private first = new Stack<T>();
  private second = new Stack<T>();
  private third = new Stack<T>();

  private compare: TComparator<T>;

  constructor(
    private firstName: string = 'First',
    private secondName: string = 'Second',
    private thirdName: string = 'Third',
    compare?: TComparator<T>
  ) {
    this.compare =
      compare ?? (((a, b) => (a as number) - (b as number)) as TComparator<T>);
  }

  addDisks(disks: T[]): void {
    for (let i = 0; i < disks.length - 1; i++) {
      if (this.compare(disks[i], disks[i + 1]) <= 0) {
        throw new Error(
          'Диски должны идти в убывающем порядке: [big ... small]'
        );
      }
    }
    for (const d of disks) {
      this.first.push(d);
    }
  }

  private moveOne(
    from: Stack<T>,
    to: Stack<T>,
    fromName: string,
    toName: string
  ): void {
    const disk = from.pop();
    if (disk === undefined) {
      throw new Error('Нет диска для перемещения');
    }

    const top = to.peek();
    if (top !== undefined && this.compare(disk, top) > 0) {
      throw new Error('Нельзя переместить больший диск на меньший');
    }

    to.push(disk);
    console.log(`Переместить диск ${String(disk)} с ${fromName} на ${toName}`);
  }
  private move(
    n: number,
    from: Stack<T>,
    fromName: string,
    to: Stack<T>,
    toName: string,
    aux: Stack<T>,
    auxName: string
  ): void {
    if (n <= 0) return;

    this.move(n - 1, from, fromName, aux, auxName, to, toName);
    this.moveOne(from, to, fromName, toName);
    this.move(n - 1, aux, auxName, to, toName, from, fromName);
  }

  solve(): void {
    const n = this.first.size();
    this.move(
      n,
      this.first,
      this.firstName,
      this.second,
      this.secondName,
      this.third,
      this.thirdName
    );
  }
}
