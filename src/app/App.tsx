import { RouterProvider } from "react-router";
import { ThemeProvider } from "next-themes";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { router } from "./routes";
import { store, persistor } from "../store";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { Landing } from "./pages/Landing";
import { useEffect } from "react";
import { auth } from "../config/firebase";
import { logout, setUser } from "../store/slices/authSlice";

function AppContent() {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();

  useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((firebaseUser) => {
    if (firebaseUser) {
      // User is logged in, sync Redux
      dispatch(setUser({
        uid: firebaseUser.uid,
        name: firebaseUser.displayName,
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL
      }));
    } else {
      // User logged out
      dispatch(logout());
    }
  });
  return () => unsubscribe();
}, [dispatch]);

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
