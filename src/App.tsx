import { Route, Routes } from "react-router-dom";
import Header from "@/components/layout/Header";
import { routes } from "@/config/routes";
import FromRoadToRiver from "@/pages/FromRoadToRiver";
import HomePage from "@/pages/HomePage";
import IndependentDesignerProject from "@/pages/IndependentDesignerProject";
import PortfolioPage from "@/pages/PortfolioPage";
import VeggieEscape from "@/pages/VeggieEscape";
import WIPPage from "@/pages/WIPPage";

const App = () => (
  <>
    <Header />
    <Routes>
      <Route path={routes.root} element={<HomePage />} />
      <Route path={routes.home} element={<HomePage />} />
      <Route path={routes.portfolio} element={<PortfolioPage />} />
      <Route
        path={routes.independentDesigner}
        element={<IndependentDesignerProject />}
      />
      <Route path={routes.veggieEscape} element={<VeggieEscape />} />
      <Route path={routes.fromRoadToRiver} element={<FromRoadToRiver />} />
      <Route path={routes.wip} element={<WIPPage />} />
    </Routes>
  </>
);

export default App;
