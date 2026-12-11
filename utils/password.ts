// ./utils/password.ts
import bcrypt from "bcrypt";

const SALT_ROUNDS = 12;

/**
 * Hashes a plaintext password using bcrypt.
 * Use this when storing a new password in your database.
 *
 * @param password - The plaintext password.
 * @returns The hashed password.
 */
export function saltAndHashPassword(password: string): string {
    return bcrypt.hashSync(password, SALT_ROUNDS);
}

/**
 * Verifies that a provided plaintext password matches a stored hash.
 * Use this during the authentication process.
 *
 * @param password - The plaintext password to check.
 * @param hash - The hashed password retrieved from the database.
 * @returns A boolean indicating whether the password is valid.
 */
export function verifyPassword(password: string, hash: string): boolean {
    return bcrypt.compareSync(password, hash);
}