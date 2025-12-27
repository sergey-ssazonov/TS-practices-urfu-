class User {
  private static userName: string;
  private surname: string;
  protected age: number;

  constructor(userName: string, surname: string, age: number) {
    User.userName = 'Ivan';
    this.age = age;
    this.surname = surname;
  }

  public setAge(age: number): void {
    this.age = age;
  }

  public getAge(): number {
    return this.age;
  }
}
