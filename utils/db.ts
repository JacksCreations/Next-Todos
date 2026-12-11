// ./utils/db.ts
import { PrismaClient } from "@prisma/client";
import { verifyPassword } from "./password";

const prisma = new PrismaClient();

/**
 * Retrieves a user from the database by email and verifies the provided plaintext password.
 *
 * @param email - The user's email address.
 * @param password - The plaintext password provided at login.
 * @returns The user object (without the password field) if credentials are valid, otherwise null.
 */
export async function getUserFromDb(email: string, password: string) {
    // Retrieve the user record from the database using the email.
    const user = await prisma.user.findUnique({
        where: { email },
    });

    // If no user is found, return null.
    if (!user) {
        return null;
    }

    // Use the verifyPassword function to check if the provided password matches the stored hash.
    const isValid = verifyPassword(password, user.password);
    if (!isValid) {
        return null;
    }

    // Optionally remove the password field before returning the user object.
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
}