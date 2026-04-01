import { Form, useNavigation, Link } from "react-router-dom";

export default function Register() {
  const nav = useNavigation();

  return (
    <>
      <h3 className="text-center mb-4">Register</h3>

      <Form method="post" replace>
        <div className="mb-3">
          <label>Name</label>
          <input name="name" className="form-control" required />
        </div>

        <div className="mb-3">
          <label>Email</label>
          <input name="email" className="form-control" required />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input name="password" type="password" className="form-control" required />
        </div>

        <button className="btn btn-success w-100" disabled={nav.state === "submitting"}>
          {nav.state === "submitting" ? "Creating..." : "Create Account"}
        </button>
      </Form>

      <div className="text-center mt-3">
        <Link to="/auth/login">Already have an account?</Link>
      </div>
    </>
  );
}
