import { Sum } from "../controllers/testing";
describe('Testing Authentication related', () => {
    test("User Object matching", () => {
        const user = { email: 'akshay@gmail.com', password: 1234 };
        expect(user.email).toBeDefined();
        expect(user.password).not.toBeNull();
    });
});
test('If 2+2 is added result should be 4', () => {
    expect(Sum(2, 2)).toBe(4);
});
