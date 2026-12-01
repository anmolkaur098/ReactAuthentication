const imgUrl = "https://i.pinimg.com/736x/8f/22/4e/8f224e036b43594e18106a26ea884a36.jpg";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  function signup() {
    navigate("/signup");
  }
  function signin() {
    navigate("/signin");
  }
  return (
    <div className="hf bgi " style={{ backgroundImage: "https://i.pinimg.com/736x/8f/22/4e/8f224e036b43594e18106a26ea884a36.jpg" }}>
      <nav className="fxc jsb p2">
        <h3 className="clr0">LOGO</h3>
        <div>
          <button
            onClick={signup}
            className="bg20 b1 fsm px2 sh2"
            style={{ color: "silver" }}
          >
            SignUp
          </button>
          <button
            onClick={signin}
            className="bg20 b1 fsm px2 sh2 ml2"
            style={{ color: "silver" }}
          >
            SignIn
          </button>
        </div>
      </nav>
    </div>
  );
}