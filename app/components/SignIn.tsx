// app/components/SignIn.tsx
import { signIn } from "@/auth";

export function SignIn() {
  return (
    <form
      action={async (formData: FormData) => {
        "use server";
        // Convert FormData to a plain object
        const data = Object.fromEntries(formData.entries());
        await signIn("credentials", data);
      }}
    >
      <label>
        Email
        <input name="email" type="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" required />
      </label>
      <button type="submit">Sign In</button>
    </form>
  );
}
