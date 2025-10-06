
function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9EAE6] px-6">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center">Create Account</h2>
        
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="border rounded p-3 bg-background text-foreground"/>
          <input
            type="email"
            placeholder="Email"
            className="border rounded p-3 bg-background text-foreground"/>
          <input
            type="password"
            placeholder="Password"
            className="border rounded p-3 bg-background text-foreground"/>
          <button
            type="submit"
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md shadow hover:opacity-90">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
