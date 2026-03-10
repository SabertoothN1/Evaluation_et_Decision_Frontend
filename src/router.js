import { createWebHistory, createRouter } from "vue-router";
import LandingPage from "./components/Auth/LandingPage.vue";
import DefaultContent from "./components/Auth/DefaultContent.vue";
import LoginPage from "./components/Auth/LoginPage.vue";
import RegisterPage from "./components/Auth/RegisterPage.vue";

import DashBoard from "./components/logged/DashBoard.vue";

import CriteriaList from "./components/logged/UserContent/CriteriaList.vue";
import ChoiceList from "./components/logged/UserContent/ChoiceList.vue";
import EvaluationPage from "./components/logged/UserContent/EvaluationPage.vue";
import MesCompanies from "./components/logged/UserContent/MesCompanies.vue";
import StepList from "./components/logged/UserContent/StepList.vue";
import CompanyCreate from "./components/logged/UserContent/CompanyCreate.vue";
import StepResults from "./components/logged/UserContent/StepResults.vue";

import UserList from "./components/logged/SuperAdmin/UserList.vue";
import SubList from "./components/logged/SuperAdmin/SubList.vue";
import SubCreate from "./components/logged/SuperAdmin/SubCreate.vue";

import ListeMembre from "./components/logged/LocalAdmin/ListeMembre.vue";
import ProcessList from "./components/logged/LocalAdmin/ProcessList.vue";
import CreateProcess from "./components/logged/LocalAdmin/CreateProcess.vue";
import CreateMembre from "./components/logged/LocalAdmin/CreateMembre.vue";

const routes = [
  {
    path: "",
    name: "home",
    component: LandingPage,
    children: [
      {
        path: "",
        name: "default-content",
        component: DefaultContent,
      },
      {
        path: "/login",
        component: LoginPage,
      },
      {
        path: "/register",
        component: RegisterPage,
      },
    ],
  },
  {
    path: "/dashboard",
    component: DashBoard,
  },
  {
    path: "/userslist",
    component: UserList,
  },
  {
    path: "/listeSub",
    component: SubList,
  },
  {
    path: "/createsub",
    component: SubCreate,
  },
  {
    path: "/mycompanieslist",
    component: MesCompanies,
  },
  {
    path: "/mycompaniescreate",
    component: CompanyCreate,
  },
  {
    path: "/companies/members/:id",
    component: ListeMembre,
  },
  {
    path: "/companies/members/create/:company_id",
    component: CreateMembre,
  },
  {
    path: "/companies/process/:company_id",
    component: ProcessList,
  },
  {
    path: "/companies/process/create/:company_id",
    component: CreateProcess,
  },
  {
    path: "/processes/:process_id/steps",
    component: StepList,
  },
  {
    path: "/steps/:step_id/criteria",
    component: CriteriaList,
  },
  {
    path: "/steps/:step_id/results",
    component: StepResults,
  },
  {
    path: "/steps/:step_id/choices",
    component: ChoiceList,
  },
  {
    path: "/steps/:step_id/evaluate",
    component: EvaluationPage,
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;