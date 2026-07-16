import WelcomeQ1 from "./components/WelcomeQ1";
import ArrayQ17 from "./components/ArrayQ17";
import BadgeQ7 from "./components/BadgeQ7";
import BadgeQ12 from "./components/BadgeQ12";
import BrokenQ2 from "./components/BrokenQ2";
import ChildQ10 from "./components/ChildQ10";
import ChildQ11 from "./components/ChildQ11";
import CounterQ14 from "./components/CounterQ14";
import FooterQ5 from "./components/FooterQ5";
import FruitsQ3 from "./components/FruitsQ3";
import LikeableCardQ19 from "./components/LikeableCardQ19";
import MovieCardQ9 from "./components/MovieCardQ9";
import ProductCardQ8 from "./components/ProductCardQ8";
import ProTypesQ13 from "./components/ProTypesQ13";
import Q16 from "./components/Q16";
import Q20 from "./components/Q20";
import StarRatinngQ18 from "./components/StarRatinngQ18";
import TernaryQ4 from "./components/TernaryQ4";
import ToggleSwitchQ15 from "./components/ToggleSwitchQ15";
import Signupform from "./components/SignupForm";
function App() {
  return (
    <div style={{ padding: "24px", fontFamily: "system-ui, sans-serif" }}>
      <h1
        style={{
          borderBottom: "2px solid #333",
          paddingBottom: "8px",
        }}
      >
      HW 20 Questions
      </h1>

      <section style={{ marginBottom: "32px" }}>
        <h2>Q1 — Welcome</h2>
        <WelcomeQ1 />
<BrokenQ2 />
<FruitsQ3 />
<TernaryQ4 />
<FooterQ5 />
<BadgeQ7 />
<ProductCardQ8 />
<MovieCardQ9 />
<ChildQ10 />
<ChildQ11 />
<BadgeQ12 />
<ProTypesQ13 />
<CounterQ14 />
<ToggleSwitchQ15 />
<Q16 />
<ArrayQ17 />
<StarRatinngQ18 />
<LikeableCardQ19 />
<Q20 />
<Signupform />
      </section>
    </div>
  );
}

export default App;