import { Link } from "react-router-dom"
import { Navbar } from "../../../component/Navbar.jsx";


export const Login=()=>{
    return(<>
      <Navbar/>

    <div
  className="container d-flex justify-content-center align-items-center"
  style={{ minHeight: "100vh" }}
>
  <div
    className="card shadow border-0"
    style={{ maxWidth: 420, width: "100%" }}
  >
    <div className="card-body p-5">
      <h2 className="text-center mb-4 fw-bold text-dark">
        <i className="fa-solid fa-right-to-bracket" /> Login
      </h2>
      <p className="text-center text-muted mb-4">
        Silakan masuk untuk melanjutkan
      </p>
      <form>
        {/* Email */}
        <div className="mb-3">
          <label className="form-label text-dark">Email</label>
          <input
            type="email"
            className="form-control border-dark"
            placeholder="Masukkan email"
            required=""
          />
        </div>
        {/* Password */}
        <div className="mb-3">
          <label className="form-label text-dark">Password</label>
          <input
            type="password"
            className="form-control border-dark"
            placeholder="Masukkan password"
            required=""
          />
        </div>
        {/* Remember */}
        <div className="form-check mb-3">
          <input
            className="form-check-input border-dark"
            type="checkbox"
            id="remember"
          />
          <label className="form-check-label text-dark" htmlFor="remember">
            Ingat saya
          </label>
        </div>
        {/* Button */}
        <button type="submit" className="btn btn-dark w-100 mb-3">
          Login
        </button>
        {/* Links */}
        <div className="text-center">
        
        </div>
        <hr className="my-4" />
        <p className="text-center text-muted small mb-0">{" "}
          Belum punya akun?
        
          <Link to="/SignUp" className="text-dark fw-bold text-decoration-none">Sign Up</Link>
        </p>
      </form>
    </div>
  </div>
</div>

    </>)
}