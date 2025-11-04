export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
};

export const users: User[] = [
  {
    id: "1",
    name: "John Smith",
    email: "test@example.com",
    password: "123456",
  },
];

export function getUserByEmail(email: string): User | undefined {
  return users.find((u) => u.email === email);
}

export function addUser(user: User) {
  console.log("ssjsjs")
  users.push(user);
}
