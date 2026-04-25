import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormCostum from "../components/form/form";
import ButtonCostum from "../components/button/button";
import AnchorCostum from "../components/anchor/anchor";
import './login.css'
function Login() {
    const navigate=useNavigate()
  const [usernameValue, setUsernameValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");

  const loginHandler = () => {
    if (usernameValue !== "rudi1" || passwordValue !== "rudi123") {
      alert("invalid login");
    } else {
      alert("sukses login");
      navigate("/dashboard")
    }
  };

  const handlerCancel = () => {
    setUsernameValue("");
    setPasswordValue("");
  };

  return (
    <div className="container">
      <FormCostum
        label="username"
        types="text"
        values={usernameValue}
        placeholder="masukkan input"
        change={(e) => setUsernameValue(e.target.value)}
      />

      <FormCostum
        label="password"
        types="password"
        values={passwordValue}
        placeholder="masukkan input"
        change={(e) => setPasswordValue(e.target.value)}
      />

      <div className="btnContainer">
        <ButtonCostum name="login" handlerBtnCta={loginHandler} />
        <ButtonCostum name="cancel" handlerBtnCta={handlerCancel} />
      </div>
      <AnchorCostum deskripsi="sudah punya akun? kalo belum bikin" name="disini" links="/registers"/>
    </div>
  );
}

export default Login;
