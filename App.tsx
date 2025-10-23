import React, { Suspense } from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import {
  ThemeProvider,
  ToastProvider,
  AppProvider,
} from "./src/shared/providers";
import { ToastContainer, UserSync } from "./src/shared/components";
import { DirectoryScreenSkeleton } from "./src/shared/components";
import { Layout } from "./src/shared/components";
import { SignedIn, SignedOut } from "@clerk/clerk-react";
import { useQuery, useAuth } from "./src/shared/adapters/index";
import { api } from "./convex/_generated/api";

// Lazy load all screen components
const LazySignInScreen = React.lazy(() =>
  import("./src/modules/auth/screens").then((m) => ({
    default: m.SignInScreen,
  })),
);
const LazySignUpScreen = React.lazy(() =>
  import("./src/modules/auth/screens").then((m) => ({
    default: m.SignUpScreen,
  })),
);
const LazyDirectoryScreen = React.lazy(() =>
  import("./src/modules/directory/screens/DirectoryScreen").then((m) => ({
    default: m.DirectoryScreen,
  })),
);
const LazyServiceListScreen = React.lazy(() =>
  import("./src/modules/directory/screens/ServiceListScreen").then((m) => ({
    default: m.ServiceListScreen,
  })),
);
const LazyProviderDetailScreen = React.lazy(() =>
  import("./src/modules/directory/screens/ProviderDetailScreen").then((m) => ({
    default: m.ProviderDetailScreen,
  })),
);
const LazyCollectionListScreen = React.lazy(() =>
  import("./src/modules/directory/screens/CollectionListScreen").then((m) => ({
    default: m.CollectionListScreen,
  })),
);
const LazyUserScreen = React.lazy(() =>
  import("./src/modules/user/screens").then((m) => ({
    default: m.UserScreen,
  })),
);
const LazyAdminScreen = React.lazy(() =>
  import("./src/modules/admin/screens/AdminScreen").then((m) => ({
    default: m.AdminScreen,
  })),
);
const LazySearchScreen = React.lazy(() =>
  import("./src/modules/directory/screens/SearchScreen").then((m) => ({
    default: m.SearchScreen,
  })),
);

// A simple component to guard access to routes that require a logged-in user
const ProtectedRoute = () => {
  return (
    <>
      <SignedIn>
        <Outlet /> {/* Render the child route if signed in */}
      </SignedIn>
      <SignedOut>
        <Navigate to="/signin" replace />{" "}
        {/* Redirect to sign in if not signed in */}
      </SignedOut>
    </>
  );
};

// Admin route guard to ensure only users with admin roles can access admin functionality
const AdminRoute = () => {
  const user = useQuery(api.users.getCurrentUser);
  const role = useQuery(
    api.roles.getById,
    user ? { roleId: user.roleId } : "skip",
  );

  if (user === undefined || role === undefined) {
    // Still loading
    return (
      <Layout>
        <DirectoryScreenSkeleton />
      </Layout>
    );
  }

  if (role && (role.key === "super_admin" || role.key === "manager")) {
    return <Outlet />;
  }

  // Redirect non-admins to the directory
  return <Navigate to="/directory" replace />;
};

// Main App component with simplified routing
const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppProvider>
          <UserSync />
          <Suspense
            fallback={
              <Layout>
                <DirectoryScreenSkeleton />
              </Layout>
            }
          >
            <Routes>
              {/* Public route for signing in */}
              <Route path="/signin/*" element={<LazySignInScreen />} />
              {/* Public route for signing up */}
              <Route path="/signup/*" element={<LazySignUpScreen />} />

              {/* Protected routes that require authentication */}
              <Route element={<ProtectedRoute />}>
                <Route
                  path="/"
                  element={<Navigate to="/directory" replace />}
                />
                <Route path="/directory" element={<LazyDirectoryScreen />} />
                <Route
                  path="/directory/category/:categoryName"
                  element={<LazyServiceListScreen />}
                />
                <Route
                  path="/directory/location/:locationId/category/:categoryName"
                  element={<LazyServiceListScreen />}
                />
                <Route
                  path="/provider/:contactId"
                  element={<LazyProviderDetailScreen />}
                />
                <Route path="/search" element={<LazySearchScreen />} />
                <Route
                  path="/collection/:collectionKey"
                  element={<LazyCollectionListScreen />}
                />

                <Route path="/profile" element={<LazyUserScreen />} />
                <Route path="/profile/:userId" element={<LazyUserScreen />} />
                <Route path="/admin" element={<AdminRoute />}>
                  <Route index element={<LazyAdminScreen />} />
                </Route>
              </Route>

              {/* Catch-all route to redirect to the main directory */}
              <Route path="*" element={<Navigate to="/directory" replace />} />
            </Routes>
          </Suspense>
        </AppProvider>
        <ToastContainer />
      </ToastProvider>
    </ThemeProvider>
  );
};

export default App;
