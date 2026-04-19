import { RouterProvider } from "react-router";
import { ThemeProvider } from "next-themes";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { router } from "./routes";
import { store, persistor } from "../store";
import { useAppSelector } from "../store/hooks";
import { Landing } from "./pages/Landing";

function AppContent() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {!user ? (
        <Landing />
      ) : (
        <RouterProvider router={router} />
      )}
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
}
