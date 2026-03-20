import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import { Navbar } from "./components/Navbar";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

import Index from "./pages/index";
import CasaBaixo from "./pages/casa-baixo";
import CasaCima from "./pages/casa-cima";
import Galeria from "./pages/galeria";
import AdminLogin from "./pages/admin-login";
import AdminPanel from "./pages/admin/index";

// Páginas sem Navbar (admin)
function AdminRoutes() {
  return (
    <Switch>
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin" component={AdminPanel} />
    </Switch>
  );
}

function PublicRoutes() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/casa-baixo" component={CasaBaixo} />
        <Route path="/casa-cima" component={CasaCima} />
        <Route path="/galeria" component={Galeria} />
      </Switch>
      <WhatsAppButton variant="fab" />
    </>
  );
}

function App() {
  // Detecta rota admin para não mostrar Navbar
  const isAdmin = window.location.pathname.startsWith("/admin");

  return (
    <Provider>
      {isAdmin ? <AdminRoutes /> : <PublicRoutes />}

      {import.meta.env.DEV && <AgentFeedback />}
      {import.meta.env.DEV && <RunableBadge />}
    </Provider>
  );
}

export default App;
