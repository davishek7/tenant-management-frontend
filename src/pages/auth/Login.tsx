import { Form, useNavigation, Link } from "react-router-dom";

export default function Login() {
  const nav = useNavigation();

  return (
    <>
      <h3 className="text-center mb-4">Login</h3>

      <Form method="post" replace>
        <div className="mb-3">
          <label>Email</label>
          <input name="email" className="form-control" required />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input name="password" type="password" className="form-control" required />
        </div>

        <button className="btn btn-primary w-100" disabled={nav.state === "submitting"}>
          {nav.state === "submitting" ? "Logging in..." : "Login"}
        </button>
      </Form>

      <div className="text-center mt-3">
        <Link to="/auth/register">Create account</Link>
      </div>
    </>
  );
}
