import {
  type RouteConfig,
  route
} from "@react-router/dev/routes";

export default [
  // * matches all URLs, the ? makes it optional so it will match / as well
  route("/", "./pages/Home.tsx"),
  route("/search/", "./pages/search/page.tsx"), // trang kết quả tìm kiếm


  // route("/company/cv/detail/:id", "./pages/company/cv/detail/page.tsx"),
  route("/companies", "./pages/company/list/page.tsx"),
  route("/company/:id", "./pages/company/page.tsx"),

  route("/job/:id", "./pages/job/page.tsx"),

  route("/job/:id/mycv", "./pages/user/cv/detail/page.tsx"),
  route("/job/:id/apply", "./pages/job/jobApply/page.tsx"),
  route("/job/:id/apply/success", "./pages/job/jobApplySuccess/page.tsx"),


  route("/user/:id", "./pages/user/profile/page.tsx"),

  route("/login", "./pages/login/page.tsx"),
  route("/register", "./pages/register/page.tsx"),
  route("/company-register", "./pages/company-register/page.tsx"),

  route("/cv/templates", "./pages/cv/templates/page.tsx"),
  route('/cv/builder', './pages/cv/builder/page.tsx'),
  route('/cv/upload-review', './pages/cv/upload-review/page.tsx'),

  route("/dashboard", "./pages/dashboard/page.tsx", [
    {
      path: "home",
      file: "./pages/dashboard/home/page.tsx"
    },
    {
      path: "saved-jobs",
      file: "./pages/dashboard/saved-jobs/page.tsx"
    },
    {
      path: "following-companies",
      file: "./pages/dashboard/following-companies/page.tsx"
    },
    {
      path: "job-alerts",
      file: "./pages/dashboard/job-alerts/page.tsx"
    },
    {
      path: "list",
      file: "./pages/dashboard/list/page.tsx"
    },
    {
      path: "company/job",
      file: "./pages/dashboard/company/job/page.tsx"
    },
    {
      path: "admin/companies",
      file: "./pages/dashboard/admin/companies/page.tsx"
    },
    {
      path: "setting",
      file: "./pages/dashboard/settings/page.tsx"
    },
    {
      path: "settings/user-profile",
      file: "./pages/dashboard/settings/profile/UserProfile/page.tsx"
    },
    {
      path: "settings/company-profile",
      file: "./pages/dashboard/settings/profile/CompanyProfile/page.tsx"
    },
    {
      path: "company/job/create",
      file: "./pages/dashboard/company/job/create/page.tsx"
    },
    {
      path: "admin/register",
      file: "./pages/dashboard/admin/register/page.tsx"
    },
    {
      path: "company/job/:id/edit",
      file: "./pages/dashboard/company/job/edit/page.tsx"
    },
    {
      path: "settings/change-password",
      file: "./pages/dashboard/settings/changePassword/page.tsx"
    },

    {
      path: "company/job/:id/view",
      file: "./pages/dashboard/company/cv/list/page.tsx"
    },
    {
      path: "cv",
      file: "./pages/dashboard/cv/list/page.tsx"
    },

    {
      path: "company/job/:jobId/view/:accountId",
      file: "./pages/dashboard/company/cv/detail/page.tsx"
    },

    // ,
    // {
    //   path:"cv/:id",
    //   file:"./pages/dashboard/cv/view/page.tsx"
    // }
  ]),



  route("*", "./pages/catchall.tsx"),
] satisfies RouteConfig;

