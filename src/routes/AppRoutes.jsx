import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import PageLoader from "../components/common/PageLoader";

// Lazy-loaded pages
const HomePage = lazy(() => import("../pages/HomePage"));

const AboutUs = lazy(() =>
  import("../pages/Company/AboutUs")
);

const Leadership = lazy(() =>
  import("../pages/Company/Leadership")
);

const CustomSoftware = lazy(() =>
  import("../pages/Solutions/CustomSoftware")
);

const Cybersecurity = lazy(() =>
  import("../pages/Solutions/Cybersecurity")
);

const AI = lazy(() =>
  import("../pages/Solutions/AI")
);
const DesignEngineering = lazy(() =>
  import("../pages/Solutions/DesignEngineering")
);

const Products = lazy(() =>
  import("../pages/Products/Products")
);

const NotFound = lazy(() =>
  import("../pages/NotFound")
);



export default function AppRoutes() {
  return (
    <Routes>
      {/* Public website routes */}

      <Route element={<MainLayout />}>
        {/* Homepage */}

        <Route
          index
          element={
            <Suspense fallback={<PageLoader />}>
              <HomePage />
            </Suspense>
          }
        />

        {/* Company routes */}

        <Route
          path="company/about"
          element={
            <Suspense fallback={<PageLoader />}>
              <AboutUs />
            </Suspense>
          }
        />

        <Route
  path="company/leadership"
  element={
    <Suspense fallback={<PageLoader />}>
      <Leadership />
    </Suspense>
  }
/>

<Route
  path="solutions/custom-software"
  element={
    <Suspense fallback={<PageLoader />}>
      <CustomSoftware />
    </Suspense>
  }
/>


<Route
  path="solutions/cybersecurity"
  element={
    <Suspense fallback={<PageLoader />}>
      <Cybersecurity />
    </Suspense>
  }
/>

<Route
  path="solutions/ai"
  element={
    <Suspense fallback={<PageLoader />}>
      <AI />
    </Suspense>
  }
/>

<Route
  path="solutions/design-engineering"
  element={
    <Suspense fallback={<PageLoader />}>
      <DesignEngineering />
    </Suspense>
  }
/>
<Route
  path="products"
  element={
    <Suspense fallback={<PageLoader />}>
      <Products />
    </Suspense>
  }
/>

        {/* Not found */}

        <Route
          path="*"
          element={
            <Suspense fallback={<PageLoader />}>
              <NotFound />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}