import type { User } from '../types/domain';

export class UserService {
  readonly #storageKey = 'ew-academy-users';

  async getDefaultUsers(): Promise<User[]> {
    const response = await fetch('/users.json');
    const users = (await response.json()) as User[];
    this.#setStorage(users);
    return users;
  }

  getUsers(): User[] {
    return this.#getStorage();
  }

  getUserById(userId: number): User | undefined {
    const users = this.#getStorage();
    return users.find(user => user.id === userId);
  }

  updateUser(user: User): User {
    const users = this.#getStorage();
    const userIndex = users.findIndex(u => u.id === user.id);
    users[userIndex] = { ...users[userIndex], ...user };
    this.#setStorage(users);
    return users[userIndex];
  }

  addUser(user: User): void {
    const users = this.#getStorage();
    this.#setStorage([user, ...users]);
  }

  #getStorage(): User[] {
    const data = sessionStorage.getItem(this.#storageKey);
    return data ? (JSON.parse(data) as User[]) : [];
  }

  #setStorage(data: User[]): void {
    sessionStorage.setItem(this.#storageKey, JSON.stringify(data));
  }
}
